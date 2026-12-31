# Resolve `min()` of a value and a `max()` with the same value

`max(1vw, 1vh)` is never smaller than `1vw`, so the outer `min()` always picks
`1vw`.
