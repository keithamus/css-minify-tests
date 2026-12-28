# Remove `mask-position` second argument when default

If only one argument is supplied to `mask-position` it will infer `center` as
the second argument. The value `center` is equivalent to `50%`, so if `center`
or a value equivalent to `50%` is used for the second argument it can safely be
removed.
