# Shorten the color keyword `transparent` to hex

According to the [CSS3 color
specification](https://www.w3.org/TR/css-color-3/#transparent), the color
keyword `transparent` is equivalent to `rbga(0, 0, 0, 0)`, which can also be
written as the shortform hex, `#0000`, which is shorter than the keyword. As
such, all uses of the word "transparent" as a color keyword should be shortend
to the hex equivalent if not being replaced with a different value in a
shorthand (like in `shorthands/0071` "Convert `transparent` to `0 0` in
`background` shorthand").
