# Drop a redundant `em` argument from `max()`

`2em` is never smaller than `1em`, so `1em` can be removed. `10px` has to stay,
as it is the largest argument when the font size is under `5px`. The arguments
that are left can be in either order.
