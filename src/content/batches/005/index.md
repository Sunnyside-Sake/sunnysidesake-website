---
id: "005"
name: Silver Hill
tagline: Start small
status: released
draft: false

accent: "#bababa"
accentWarm: "#cacaca"

rice: Calrose
polishRatio: 70
koji: Yellow
# Quoted: an unquoted # starts a YAML comment and would silently drop the "#9".
yeast: "WY4134 #9"
water: NYC Tap

# NOTE: 70% seimaibuai. Ginjo requires 60% or less, so this is junmai —
# not junmai ginjo. Flagged to Dan; change if his records differ from
# what the printed label states.
grade: Junmai

# Cloudy. Sits alongside the grade rather than replacing it — a sake can be
# Junmai AND nigori, which is why style is a list and not part of `grade`.
# Second nigori in the catalogue after 004.
style:
  - Nigori

labelFront: "./label-front.png"
labelBack: "./label-back.png"
# Both in-situ shots moved to the gallery; this cutout is all that is left.
# Cut out from IMG_1342 — a later frame from the same bar with both bottles
# standing. Cropped to Silver Hill first, then segmented: the earlier frame
# failed because segmentation grabbed the whole shelf.
#
# Silver Hill was never photographed against a plain ground, so this is a
# segmented bar frame and carries the artefacts to prove it: a red streak on
# the right shoulder and a yellow patch low right, both bar background the
# matting kept. Reshoot before relying on it any larger than it renders.
bottleCutout: "./bottle-cutout.png"

# TODO — not printed on the label, needs your records:
#   brewStarted, released, abv, smv, acidity, tastingNotes, servingTemp,
#   pairing, thesis, batchNotes, and readings.csv
---
