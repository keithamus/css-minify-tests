# Drop a redundant value from `clamp()`

`2em` is never smaller than the maximum of `1em`, so it is always limited to
`1em`. The minimum still applies, which leaves `max()` with its arguments in
either order.
