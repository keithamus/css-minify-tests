# Do not resolve `em` using `font-size` from the same rule

It is tempting to reduce this to `width:30px`, but another rule, stylesheet or
inline style can override `font-size` without overriding `width`. With
`font-size: 40px` from elsewhere, the width has to be `50px`.
