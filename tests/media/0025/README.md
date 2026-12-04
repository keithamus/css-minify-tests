# Merging intersecting media queries

There are 4 media queries, the 1st and 3rd have a matching condition and can be
merged. The 2nd and 4th have a separate matching condition and can be merged.
There is nothing specificity or cascade related that would block the re-ordering
of these blocks to be adjacent and mergable. The order of the `@media` blocks
can therefore be in any order.
