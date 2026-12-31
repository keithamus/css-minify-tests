# Flatten `min()` nested in `min()`

The smallest of a group is the same whether or not some of it is compared first,
so the inner arguments can move to the outer function, in any order.
