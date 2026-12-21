# Merge overlapping rules after normalizing colors

Color keywords, like `red` or `antiqueWhite` are not case sensitive. For better
gzipping, all keywords should be lowercased. After normalizing the colors, the
two rules have an overlapping `color:red`. The `.a` selector can be added to the
`.b` rule and the `color:red` can be removed from the `.a` rule. This results in
the shortest outcome, however, it is depenendent on the selector (`.a`) being
shorter than the properties being de-duplicated (`color:red` in this case).
