# Minify `random()` used in a color with `property-scoped`

This test creates a random hue in an `hsl()` function. The `property-scoped`
keyword reuses the randomly generated hue for all elements with this property.
Without it, each element's text color would have a different hue.
