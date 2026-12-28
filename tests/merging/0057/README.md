# Reposition and merge `@media` blocks when safe

There are 3 `@media` blocks with the same condition (`print`). A rule separates
the first from the rest, and has a potential collision with the first,
preventing it from being moved down. However, the following 2 `@media` blocks
have no collision with the `.y` rule, and can be moved above it to become
adjacent to the first `@media print` block. Once adjacent they can be merged.
The second rule in this media query, `.a,.b` sets the `top` property. This is
followed by a `.b` rule that also sets this property. Immediately overriding
`.b` in the prior rule, allowing it to be removed from the selector list.
