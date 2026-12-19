# Subnest `:checked:focused` in inner nesting group

The first 3 and last rule start with `input:`. The 4th and 5th rule target
elements with a class of `b`, and both have a single `display` property.
However, the 5th rule is higher specifity meaning it can safely be moved above
the 4th rule to be adjacent with the rest of the `input` prefixed rules. Once
adjacent, the rules can be nested under this top level `input`. At this level
3 of the rules now begin with `&:checked`. There are two rules with the same
property (`color`), `&:focus .a` and `&:checked:focus .a` however they too have
differing specificity and are safe to reposition so all rules at this level that
start with `&:checked` can be nested together. This includes a `&:focused`
nested under `&:checked` nested under `input`.
