# Combine `em` and `rem` on `:root`

`rem` is the font size of the root element, so on `:root` itself `1em` always
equals `1rem`, whatever `font-size` is. This is only safe because the selector
can match nothing but the root element.
