# Omit the default flex-grow before a zero length

A `flex` shorthand with just the basis by itself defaults both other flex values
`1`, so `flex: 1 1 0px` or `flex: 1 0px` can both be shortened to `flex: 0px`,
however `0q` is shorter than `0px`.
