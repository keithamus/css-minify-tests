# Do not simplify `clamp()` when every argument can be picked

This is `2em` when the font size is under `5px`, `10px` from there up to
`10px`, then `1em`. Although `2em` is never smaller than `1em`, no argument is
redundant. The last two arguments can be in either order.
