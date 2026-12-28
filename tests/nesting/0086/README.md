# Rules with interwoven media queries that get nested

Because the first media query only targets `.b{top}` and the following rule only
targets `.b{left}`, their positions can be safely swapped. This makes the
`@media` blocks with identical conditions adjacent and mergable. Since the media
query only contains rules with the `.b` selector, it can be nested under the
`.b` rule.

The `.a` and `.c` rules have identical declarations (`{color:red}`). Since the
properties they contain are not targeted by the `.b` rules, the `.b` rules can
be moved above or below the `.a` and `.c` rules to allow them to be merged.
