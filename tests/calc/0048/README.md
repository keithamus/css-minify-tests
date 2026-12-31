# Combine `em` and `%` in `font-size`

In `font-size`, both `1em` and `100%` are the parent's font size, so the two
units can be added without knowing what that size is. `150%` is then one byte
shorter than `1.5em`.
