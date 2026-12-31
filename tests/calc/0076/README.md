# Replace a nested `min()` with `vmin`

`min(2vw, 2vh)` is `2vmin`, including when it is an argument of another
function. The outer `max()` has to stay, as `1vw` is larger when the viewport is
more than twice as wide as it is tall.
