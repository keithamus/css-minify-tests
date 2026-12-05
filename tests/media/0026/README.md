# Remove overridden `@media print` block

In this test, the first `.b` rule is overridden by the last and can be removed.
The media query is also overridden by the last `.b` rule. In the source, if
printed, an element with a class of `b` would be `tan`. This makes the media
query removable.
