# Remove `50%` from `background-position: x% 50%`

When the `background-position` property's first argument is a percentage, the
second argument defaults to `50%` if not provided. It is therefore safe to
remove the second argument if it is equal to `50%` and the first argument is a
valid percent.

When a keyword can be represented as a percent and it is shorter, then it should
also be checked for this optimization. For example `right center` becomes
`100% 50%` which can be represented as just `100%`.
