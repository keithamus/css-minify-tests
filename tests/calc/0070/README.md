# Do not treat `cqi` and `cqw` as equal

`cqi` is the inline axis, which is only the same as the width in horizontal
writing modes. In a vertical writing mode it is the height, so both arguments
have to be kept.
