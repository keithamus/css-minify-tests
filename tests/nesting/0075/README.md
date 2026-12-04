# Nesting pseudo-classes separated by `@media` block

All rules here can be nested under the same parent `.a` rule. The separating
media query can be nested too and should not prevent the following `:hover` from
being nested. Nesting order should be stable/idempotent.
