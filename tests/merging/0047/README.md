# Merge rules with commonalities removing duplicate properties

In this test `.a`, `.b`, and `.c` all have a `display: block` property/value
pair. Since `.a` has no other properties, all 3 selectors can be placed on the
first rule, and the duplicate `display:block`'s can be removed from the
following rules.
