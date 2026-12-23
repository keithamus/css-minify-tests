# Minify `random()` with `element-scoped` and ident

The `--random-rotation` ident is used to cache a random seed/key for use when
multiple properties need to reference the same random value. The
`element-scoped` keyword lets each `.card` element on the page have it's own
scoped randomness. 
