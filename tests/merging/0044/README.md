# Move non-overlapping media queries to allow merging

There are 3 media queries with a condition of `width < 3px`. The first two have
rules that style the `width` property, which must remain above the `width < 2px`
query that follows them and contains a rule that also styles `width`. The last
query styles `margin`, and therefore must remain after the `.d` rule that
precedes it in the source. However, nothing prior to `.d` has an overlapping
`margin` property, so it is safe to move it above any/all of them.
