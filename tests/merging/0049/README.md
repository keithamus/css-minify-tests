# Shared-declaration merging + overlapping selector groups

All property/value pairs in the first rule are included in the second rule. So
the selectors from the second rule can be applied to the first rule, then the
duplicated properties can be removed from the second rule, only leaving `height`
behind. The second and 4th rule both have `.c` and `.e` in the selectors and
matching property/value pairs. Again, the later rule has additional properties
not in the earlier one. Since the later rule only has selectors included in the
earlier one, nothing changes in the earlier rule, the `height:6px` in the later
rule just gets removed. The `.x` rule separating them has no conflicts with the
rule above/below, making these merges safe.
