# Replace `max-width:calc()` with `width<=calc()`

A `max-width:` in a media query condition is always equivalent to a `width<=`,
even if the value the width is compared against is a `calc()` CSS function.
