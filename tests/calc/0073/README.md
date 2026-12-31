# Replace `min()` of negative `vw` and `vh` with `vmax`

A negative multiplier reverses the comparison. The smaller of `-1vw` and `-1vh`
comes from the larger viewport axis, so the result is `-1vmax`, not `-1vmin`.
