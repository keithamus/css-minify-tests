# Replace `min()` nested in `max()` with `clamp()`

`clamp(a, b, c)` is defined as `max(a, min(b, c))`, so it is a shorter way to
write the same value. The arguments of `min()` can be in either order.
