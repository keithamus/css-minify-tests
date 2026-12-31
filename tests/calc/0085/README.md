# Resolve `clamp()` when the value is never above the minimum

`1em` is never larger than the minimum of `2em`, and a maximum can only make it
smaller, so the result is always `2em`.
