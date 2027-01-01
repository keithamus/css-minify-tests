# Always convert `rem` to `em` in media query conditions

In media queries both `em` and `rem` are relative to the initial font size, not
to any `font-size` in the stylesheet. The result must stay in `em`, as the
initial font size is a user preference and not always `16px`.
