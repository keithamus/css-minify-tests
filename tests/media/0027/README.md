# Multiple interwoven `@media` blocks with partially overlapping rules

This test has 7 media queries alternating between `screen` and `print`. The `.b`
and `.c` rules both have a matching declaration of `top:2px`. So although they
are the same specificity, and target the same properties, their values are also
the same, and therefore reordering of them will not meaningfully impact the
cascade. Because of this, we can swap the position of the first `screen` query
and the second `print` query. This makes two `screen` and two `print` queries
become adjacent and mergable. This logic can be repeated across the rest of the
test to achieve the expected output.
