# Moving, merging, then nesting, with longer class names

There are two rules with identical declarations of `color:tan` and two with
`color:gold`. Moving both `tan` rules to the bottom is a safe move, making them
adjacent and mergable. The remaining 3 rules at the top are all related to
`.card` and can be nested, including nesting and merging the `gold` rules.
