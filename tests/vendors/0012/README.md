# `-moz-range-thumb` and `-webkit-slider-thumb` cannot be merged

In this test, both rules are identical, however, they are browser specific,
so if merged, a browser would ignore the entire rule if it does not recognize
one of the selectors. Wrapping in `:is()` will not work because `:is` does not
support psuedo-elements, so the entire rule would be ignored in that scenario
too.
