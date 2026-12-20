# Remove defaults from `transition` shorthand

The `transition` shorthand applies the default values for delay (`0s`), duration
(`0s`), property (`all`), timing-function (`ease`), and behavior (`normal`).
Since `ease` is a default, if it is included, it can be safely removed.

* https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition#formal_definition
