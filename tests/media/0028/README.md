# Combine `em` and `rem` in a media query

In media queries both `em` and `rem` are relative to the initial font size, not
to any `font-size` in the stylesheet, so they can be added. The result must stay
in `em`, as the initial font size is a user preference and not always `16px`.
