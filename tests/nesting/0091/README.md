# Renesting with `:is` and longer tag names

The two selectors on this rule are nearly identical and could benefit from
nesting. The `:is(section.alpha,section.beta)` can be converted to
`section{&.alpha,&.beta}` because the tag name is long enough for this to be
beneficial. A shorter tag, like `p` would not benefit from this nesting.
