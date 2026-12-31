# Remove empty rule after deleting useless prop defined in previous shorthand

The `.a,.b` rule defines a margin shorthand of `0` for `.b`. This is followed by
a `.b` rule setting `margin-top` also to `0`. This is a useless declaration.
After deleting `margin-top:0` the `.b` rule is empty and should be removed.
