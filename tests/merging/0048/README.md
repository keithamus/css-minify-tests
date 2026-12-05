# Removable rule between mergable media queries

The first `.b` rule only contains the `color` property, which is later
overridden by another `.b` rule, making the first one removable. After removal
the two media queries with identical conditions become adjacent and can be
merged.
