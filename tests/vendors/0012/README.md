# `-moz-range-thumb` and `-webkit-slider-thumb` can be merged using `:is`

In this test, both rules are identical, however, they are browser specific,
so if merged, a browser would ignore the entire rule if it does not recognize
one of the selectors. To prevent this, they can be wrapped in `:is()`.
