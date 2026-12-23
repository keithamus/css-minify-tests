# Minify `random()` with a step argument

The 3rd argument in this `random(-3deg,3deg,1deg)` test (`1deg`) sets the step
(or distance) for randomness. Rather than producing a value like `-1.759312deg`
it exclusively produces `-3deg`, `-2deg`, `-1deg`, `0deg`, `1deg`, `2deg`, and
`3deg`.
