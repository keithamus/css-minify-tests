# Drop a redundant maximum from `clamp()`

`1em` is never larger than `2em`, so the maximum has no effect. The minimum
still applies, which leaves `max()` with its arguments in either order.
