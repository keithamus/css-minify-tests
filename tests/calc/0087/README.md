# Drop a redundant zero minimum from `clamp()`

A font size is never negative, so neither `1em` nor `10px` can be below `0px`
and the minimum has no effect. This leaves `min()` with its arguments in either
order.
