# Nested `& :is(list) > * `

The Since the `&` is followed by space, it is optional. The `.b,.c,.d` list in
the `:is()` pseudo-class are all classes, which are equal specificity and safe
to unwrap from the `:is()`, however this requires subnesting the `>*`.
