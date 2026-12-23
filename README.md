# NG7 — v77

Stars follow smoothly, never tied to scroll: the orb's home centre is its
own capped-speed smoothed state (fast scroll no longer drags/tears the
cluster), section mood/shape/anchor changes react only once you settle in
a place, morphs queue instead of interrupting (4.2s), place radius and
travel lean ease. Scroll lag removed: the sky always draws the same
pre-rendered layers (front near-stars included, crossfaded on rebuild),
quality changes only when settled, orb particles use a pre-rendered dot
sprite with offscreen culling and a sleeping front canvas in companion
mode. Menu opens gradually: panel rises over .62s, rows stagger in.

Live: https://ng7-nabil.github.io/ng7-site/
Admin: https://ng7-nabil.github.io/ng7-site/admin.html
