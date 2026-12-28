# Merge rules using `random()` after minification

In this test, the `.b` rule has a removable `auto` keyword (see `/random/0002`
"Remove `auto` from `random()`"). After it is removed, it will be identical to
the `.a` rule, making them mergable.
