# Do not remove identical `random()` arguments using `property-index-scoped`

The `property-index-scoped` keyword in the CSS function `random()` in this test
creates a random value between `.5rem` and `2rem` then uses that value for the
`padding-top` and `padding-bottom` of all `h1` elements. It also creates a
**different** random number between `.5rem` and `2rem` and uses it for the
`padding-left` and `padding-right` of all `h1` elements.

Usually if all the arguments in a `padding` or `margin` property are the same,
eliding the duplicates and keeping only one of the values is safe. But that is
not the case in this test. Even though both arguments are identical, removing
one will produce different results in the browser and be incorrect.
