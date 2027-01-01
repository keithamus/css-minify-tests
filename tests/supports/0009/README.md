# Merge rules after removing useless support

All browsers since 2017 have had `display:grid` support, making this check
pointless and removable. After removing it, the adjacent `a` rules can be
merged, and the `color` property deduped.

**See:** `supports/0003` "Elide `@supports` for universally supported property"
