# Combine `em` and `%` in `line-height`

Percentages in `line-height` are relative to the element's own font size, which
is also `1em`, so the units can be added. The result must not become `1.5`: a
number is inherited as a multiplier, `150%` is inherited as a fixed length.
