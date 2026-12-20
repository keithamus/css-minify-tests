# Remove second argument in `translate` when it is `0`

A `translate` property when handed a single argument will automatically set the
second argument to a `0`. If the second argument is already a `0` it can safely
be removed.

* https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/translate#single_length-percentage_values
