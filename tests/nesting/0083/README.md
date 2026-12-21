# Nest adjacent rules after removing useless `:is()`

The `:is(.a)` is wrapped around a single class, and can safely be unwrapped.
Once removed, both rules begin with `.a` and can be nested for the shortest
result.
