# Remove duplicate properties applied to the same class and merge classes

All 3 rules contain `display: block`, and the 2nd and 3rd rules have the
selector `.b`. All selectors can be merged into one rule with `.b` leftover as
a second rule handling just `color:red`.
