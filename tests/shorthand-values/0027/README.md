# Shorten `flex` basis from `0px` to `0q`

With `flex: 2 0px`, the flex-basis (`0px`) unit cannot be shortened to `0` as
this is ambiguous with flex-shrink; `flex:2 0px` would be written long-hand as
`flex-grow:2;flex-shrink:1;flex-basis:0px`, but `flex:2 0` would be written
long-hand as `flex-grow:2;flex-shrink:0;flex-basis:0%`, changing the meaning.
However, `0px` can be replaced with `0q` - `0q` is synonymous with `0px`, but
one byte shorter.
