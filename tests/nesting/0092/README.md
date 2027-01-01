# Nesting sibling selectors and media query with pseudo-class

The rules in this test all begin with
`.toggle-input.is-x .label,.toggle-input.is-y .label`, which can be nested as:
`.toggle-input{&.is-x,&.is-y{.label{`. The `@media` block only contains one rule
which follows this same pattern, allowing it to be nested too. Due to
specificity the `red` declaration must occur before the `gold` and `tan`.
However, the `gold` and `tan` can go in any order.
