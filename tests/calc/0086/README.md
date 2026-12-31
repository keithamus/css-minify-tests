# Resolve `clamp()` when the maximum is never above the minimum

`clamp()` picks its minimum when the minimum is larger than the maximum. `2em`
is never smaller than `1em`, so the result is `2em` whatever the value is.
