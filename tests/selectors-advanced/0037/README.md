# Remove useless nested `:is` prefixed with `>`

This test has selectors wrapped in a `:is()` that are the same level of
specificity, and also known to be safe, so there is no need to keep them in the
`:is()` unless it results in a shorter outcome. This optimization is completely
based on the length and amount of selectors in the `:is()`. In some cases, it
would be shorter to retain the `:is()`.
