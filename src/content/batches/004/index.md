---
id: "004"
name: Sassy Snow Angel
tagline: The world is not ready
status: released
draft: false

accent: "#a6cff3"
accentWarm: "#b7e4e7"

rice: Yamada Nishiki
polishRatio: 40
koji: Aspergillus oryzae
yeast: 1001 & 1801
water: NYC Tap

# 40% seimaibuai — daiginjo territory.
grade: Junmai Daiginjo

# Cloudy — the reason for the name and the pale label. Sits alongside the
# grade rather than replacing it. No photograph shows it any more; the
# shelf shot that did was dropped pending better pictures.
#
# Dan notes this is SOMETIMES carbonated as well. Not recorded as a style
# because a batch page describes one batch: if THIS batch was carbonated,
# add "Sparkling" here; if not, leave it. "Sometimes" would be ambiguous
# to a reader holding a specific bottle.
style:
  - Nigori

labelFront: "./label-front.png"
labelBack: "./label-back.png"

# GENERATED IMAGE, not a photograph — and unlike 007, this batch HAS been
# bottled and photographed. The render was chosen anyway, deliberately: every
# clean-background photo of 004 shows the bottles EMPTY, shot before filling,
# and 004 is a nigori. An empty bottle misrepresents a cloudy sake about as
# badly as a render does. The frames that do show it filled are restaurant
# table shots that segmentation cannot cut out — U2Net grabs the blue arch
# off the label instead of the bottle.
#
# Built from this batch's own label-front.png plus a real 004 bottle
# (orig-IMG_4789) for the glass, cap and proportions.
#
# Verified against label-front.png before landing:
#   five filled arches, white borders and gaps, gradient mint-green to
#   periwinkle left-to-right, "Sunnyside Sake" / "Sassy Snow Angel" exact,
#   nothing above the arches, one cool-mark cluster so nothing was invented.
#   Arch aspect 0.874 vs 0.839 (3.9% — a uniform stretch, shape IoU 96.0%).
#   Liquid opacity: mean RGB 231/223/205, std dev 14.7 across the shoulder,
#   i.e. flat and bright, genuinely opaque rather than a transparent fill.
#   Cutout soft edge 1.2%.
#
# Known imperfection: the render's neck is longer than the real bottle's,
# which is stouter. Replace with a photograph of a FILLED bottle against a
# plain ground whenever one exists, and delete bottleAltText with it.
#
# A real-photo cutout of this batch also exists (the back label, with the
# printed spec table legible) but it is an empty bottle. It lives in
# .scratch/004-back-cutout.png, which is gitignored — move it somewhere
# durable if it is wanted later.
bottleCutout: "./bottle-cutout.png"
bottleAltText: "Rendering of the Sassy Snow Angel bottle: clear glass filled with cloudy white nigori, black label carrying the five-arch mark."

# TODO — not printed on the label, needs your records:
#   brewStarted, released, abv, smv, acidity, tastingNotes, servingTemp,
#   pairing, thesis, batchNotes, and readings.csv
---
