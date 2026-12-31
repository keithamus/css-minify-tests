# Do not replace `max()` nested in `min()` with `clamp()`

`clamp(10px, 5vw, 1em)` is `10px` when the font size is `8px`, but the source is
`8px`. The functions cannot be flattened into one either, as `min()` and
`max()` pick opposite ends.
