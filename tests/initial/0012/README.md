# Set `content:initial` to shorter value based on selector

For the `::before` and `::after` pseudo-elements, the `content` property's
`initial` value computes to `none`. For other pseudo-elements such as
`::marker`, `::placeholder`, or `::file-selector-button`, it produces the
element's `initial` (or `normal`) content. For regular elements or page margin
boxes, it computes to the element's descendants.

* https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/content#formal_definition
