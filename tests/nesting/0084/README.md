# Deeply nest similar adjacent rules after removing `:is()` during nesting

Both rules can be nested under `.z`. The `:is(.b,.c)` can become its own nested
level, making the `:is()` wrapper no longer needed. The remaining rules both
begin with `li li`, which they can be nested under.
