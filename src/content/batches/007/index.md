---
# Transcribed from the printed labels (logos/New Sake Label (Rodeo + WRKY)/:
# front-lucky-7-swapped, back-lucky-7). Anything the labels do not state is
# left blank rather than guessed — see the TODO block.
id: "007"
name: lucky 7
# The phrase printed on the back label.
tagline: Queens Finest
# Still fermenting: brewed from Oct 30, 2026 (moromi day 1 = Nov 9).
status: active
draft: false

# The label's arch-and-name gradient runs Rodeo red to orange.
accent: "#ff3131"
accentWarm: "#ff914d"

# Moto started Oct 30, 2026 — the 5 gal #1001 batch in the brew log
# (latenitght_labs/sake/batches/2026-10-30_both_batches_brew_log.md).
brewStarted: 2026-10-30

# As printed on the back label: "Yamadanishiki @ 60%", "Ida - Yellow",
# "1001", "Spring". The page joins rice and polishRatio back into "@60%".
rice: Yamadanishiki
polishRatio: 60
koji: "Ida - Yellow"
yeast: "1001"
water: Spring

# grade: deliberately not set. The classification is Dan's call
# (content.config.ts); 60% sits on the junmai ginjo line in the schema's table.

labelFront: "./label-front.png"
labelBack: "./label-back.png"

# GENERATED IMAGE, not a photograph. This batch has never been bottled — it
# went into moromi on 2026-11-09 and is still fermenting — so no bottle of
# lucky 7 exists to photograph. The render was made from two references: this
# batch's own label-front.png, and 001's bottle.jpg for the glass and cap.
#
# Verified before it landed here, against label-front.png:
#   arch aspect 0.863 vs 0.871 (0.9% apart), five arches, gradient running red
#   to orange left-to-right, strings "lucky 7" / "Sunnyside" / "Sake" exact,
#   no invented text, and only 18 pixels of the original artwork unmatched.
#   Cutout soft edge 1.5% — tighter than the real-photo cutouts at 1.8-1.9%.
#
# Replace with a real photograph once the batch is bottled, and delete
# bottleAltText in the same commit.
bottleCutout: "./bottle-cutout.png"
bottleAltText: "Rendering of the lucky 7 bottle; this batch is still fermenting and has not been bottled."

# TODO — not on the labels, needs your records:
#   grade, released, abv, smv, acidity, tastingNotes, servingTemp, pairing,
#   thesis, batchNotes, readings.csv, and a real bottle photo once bottled
---
