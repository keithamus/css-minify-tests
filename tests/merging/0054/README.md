# Merge overlapping rules after normalizing zero-units

The `top:0px` can safely be shortened to `top:0`. After this is applied, the
two rules have an overlapping `top:0`. The `.a` selector can be added to the
`.b` rule and the `top:0` can be removed from the `.a` rule. This results in
the shortest outcome, however, it is depenendent on the selector (`.a`) being
shorter than the properties being de-duplicated (`top:0` in this case).
