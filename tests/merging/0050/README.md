# Merged declaration overridden by a later rule

The selectors `.a`, `.b`, `.c` and `.d` all have a `margin:0` applied, so they
can be merged into the first `.a` rule that only contains that property. Then
the `margin:0` can be removed from the subsequent rules. This leaves the `.d`
rule empty, so it can be discarded. The last rule also targets `.c` with an
overriding `margin:5px` property. So it can be removed from the selector list of
the first rule.
