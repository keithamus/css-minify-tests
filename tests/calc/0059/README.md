# Do not resolve `max()` with `em` and `px`

Which argument is larger depends on the font size, so both have to be kept. It
is not safe to assume that `1em` is `16px`.
