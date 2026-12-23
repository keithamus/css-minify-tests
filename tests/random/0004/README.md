# Minifiy `random()` with `fixed` keyword

The `fixed` keyword is paired with a value between 0 and 1 to represent to lower
and upper bounds of randomness (`1em` and `40vw` in this case). It forces the
random outcome to a specific value. This is primarily used for debuggin during
development to evaluate if something looks correct at specific points in the
range of allowed randomness.
