/* Minimal QR encoder (byte mode, EC level M, versions 1-6, mask 0).
   No external API. Returns a 2D boolean matrix, or null if text is too long.
   Verified against the Python `qrcode` reference library (same parameters). */
(function (global) {
  "use strict";
  // [totalCodewords, ecPerBlock, [[blocks, dataPerBlock], ...]] for EC level M
  var TABLE = {
    1: [26, 10, [[1, 16]]],
    2: [44, 16, [[1, 28]]],
    3: [70, 26, [[1, 44]]],
    4: [100, 18, [[2, 32]]],
    5: [134, 24, [[2, 43]]],
    6: [172, 16, [[4, 27]]]
  };
  var ALIGN = { 1: [], 2: [6, 18], 3: [6, 22], 4: [6, 26], 5: [6, 30], 6: [6, 34] };
  var REMAINDER = { 1: 0, 2: 7, 3: 7, 4: 7, 5: 7, 6: 7 };

  // GF(256) tables, primitive 0x11d
  var EXP = new Array(512), LOG = new Array(256);
  (function () {
    var x = 1;
    for (var i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11d; }
    for (var j = 255; j < 512; j++) EXP[j] = EXP[j - 255];
  })();
  function gfMul(a, b) { return a && b ? EXP[LOG[a] + LOG[b]] : 0; }
  function rsGen(deg) {
    var poly = [1];
    for (var i = 0; i < deg; i++) {
      var next = new Array(poly.length + 1).fill(0);
      for (var j = 0; j < poly.length; j++) {
        next[j] ^= gfMul(poly[j], EXP[i]);
        next[j + 1] ^= poly[j];
      }
      poly = next;
    }
    return poly; // coefficients, highest degree last
  }
  function rsEncode(data, deg) {
    var gen = rsGen(deg);
    var res = new Array(deg).fill(0);
    for (var i = 0; i < data.length; i++) {
      var factor = data[i] ^ res[deg - 1];
      for (var j = deg - 1; j > 0; j--) res[j] = res[j - 1] ^ gfMul(gen[j], factor);
      res[0] = gfMul(gen[0], factor);
    }
    return res.reverse();
  }

  function encode(text) {
    var bytes = Array.from(new TextEncoder().encode(text));
    var version = 0, spec = null, dataCapacity = 0;
    for (var v = 1; v <= 6; v++) {
      var s = TABLE[v];
      var cap = s[2].reduce(function (a, g) { return a + g[0] * g[1]; }, 0);
      if (4 + 8 + bytes.length * 8 <= cap * 8) { version = v; spec = s; dataCapacity = cap; break; }
    }
    if (!version) return null;

    // bitstream: mode 0100, length 8 bits, data, terminator, pad
    var bits = [];
    function push(val, len) { for (var i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); }
    push(0x4, 4); push(bytes.length, 8);
    bytes.forEach(function (b) { push(b, 8); });
    var capBits = dataCapacity * 8;
    push(0, Math.min(4, capBits - bits.length));
    while (bits.length % 8) bits.push(0);
    var data = [];
    for (var i = 0; i < bits.length; i += 8) {
      var byte = 0; for (var k = 0; k < 8; k++) byte = (byte << 1) | bits[i + k];
      data.push(byte);
    }
    for (var p = 0; data.length < dataCapacity; p++) data.push(p % 2 ? 0x11 : 0xec);

    // split into blocks, EC, interleave
    var blocks = [], offset = 0;
    spec[2].forEach(function (g) {
      for (var b = 0; b < g[0]; b++) {
        var chunk = data.slice(offset, offset + g[1]); offset += g[1];
        blocks.push({ data: chunk, ec: rsEncode(chunk, spec[1]) });
      }
    });
    var codewords = [];
    var maxData = Math.max.apply(null, blocks.map(function (b) { return b.data.length; }));
    for (var i2 = 0; i2 < maxData; i2++) blocks.forEach(function (b) { if (i2 < b.data.length) codewords.push(b.data[i2]); });
    for (var i3 = 0; i3 < spec[1]; i3++) blocks.forEach(function (b) { codewords.push(b.ec[i3]); });

    var finalBits = [];
    codewords.forEach(function (c) { push2(finalBits, c, 8); });
    for (var r = 0; r < REMAINDER[version]; r++) finalBits.push(0);

    return draw(version, finalBits);
  }
  function push2(arr, val, len) { for (var i = len - 1; i >= 0; i--) arr.push((val >> i) & 1); }

  function draw(version, bits) {
    var size = version * 4 + 17;
    var m = [], reserved = [];
    for (var y = 0; y < size; y++) { m.push(new Array(size).fill(false)); reserved.push(new Array(size).fill(false)); }
    function set(x, y, val) { if (x >= 0 && x < size && y >= 0 && y < size) { m[y][x] = !!val; reserved[y][x] = true; } }

    function finder(x0, y0) {
      for (var dy = -1; dy <= 7; dy++) for (var dx = -1; dx <= 7; dx++) {
        var x = x0 + dx, y = y0 + dy;
        if (x < 0 || x >= size || y < 0 || y >= size) continue;
        var ring = dx === 0 || dx === 6 || dy === 0 || dy === 6;
        var core = dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4;
        set(x, y, (dx >= 0 && dx <= 6 && dy >= 0 && dy <= 6) && (ring || core));
      }
    }
    finder(0, 0); finder(size - 7, 0); finder(0, size - 7);

    // timing
    for (var i = 8; i < size - 8; i++) { set(i, 6, i % 2 === 0); set(6, i, i % 2 === 0); }

    // alignment patterns
    var centers = ALIGN[version];
    centers.forEach(function (cy) {
      centers.forEach(function (cx) {
        if ((cx === 6 && cy === 6) || (cx === 6 && cy === size - 7) || (cx === size - 7 && cy === 6)) return;
        for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++)
          set(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
      });
    });

    // reserve format info areas + dark module
    for (var f = 0; f < 9; f++) { if (!reserved[8][f]) set(f, 8, false); if (!reserved[f][8]) set(8, f, false); }
    for (var f2 = 0; f2 < 8; f2++) { set(size - 1 - f2, 8, false); set(8, size - 1 - f2, false); }
    set(8, size - 8, true); // dark module

    // place data, mask 0: (x + y) % 2 === 0
    var idx = 0, upward = true;
    for (var col = size - 1; col > 0; col -= 2) {
      if (col === 6) col = 5;
      for (var step = 0; step < size; step++) {
        var row = upward ? size - 1 - step : step;
        for (var c = 0; c < 2; c++) {
          var x = col - c;
          if (reserved[row][x]) continue;
          var bit = idx < bits.length ? bits[idx++] : 0;
          if ((x + row) % 2 === 0) bit ^= 1;
          m[row][x] = !!bit;
        }
      }
      upward = !upward;
    }

    // format info: EC level M = 00, mask 000 -> data 00000, BCH(15,5), mask 0x5412
    var fmtData = 0; // (M=00)<<3 | mask 0
    var d = fmtData << 10, g = 0x537;
    for (var s = 14; s >= 10; s--) if ((d >> s) & 1) d ^= g << (s - 10);
    var fmt = ((fmtData << 10) | d) ^ 0x5412;
    function fmtBit(i) { return ((fmt >> i) & 1) === 1; }
    // first copy
    var pos1 = [[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]];
    pos1.forEach(function (p, i) { m[p[1]][p[0]] = fmtBit(i); });
    // second copy
    for (var i2 = 0; i2 < 7; i2++) m[8][size - 1 - i2] = fmtBit(i2);
    for (var i3 = 0; i3 < 7; i3++) m[size - 7 + i3][8] = fmtBit(8 + i3);
    m[size - 8][8] = true; // dark module (already)
    return m;
  }

  global.NG7QR = { encode: encode };
})(typeof window !== "undefined" ? window : globalThis);
