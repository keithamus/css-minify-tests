# Remove `center` from `background-position:x center`, when `x` is a keyword

When the `background-position` property's first argument is `top`, `bottom`,
`left`, `right`, or `center` the second argument defaults to `center` if not
provided. It is therefore safe to remove the second argument if it is equal to
`center` and the first argument is a keyword.
