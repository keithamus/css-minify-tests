# Merge overlapping rules after normalizing duration units

The `300ms` can safely be shortened to `.3s`. After this is applied, the two
rules have an overlapping `transition-duration:.3s`. The `.a` selector can be
added to the `.b` rule and the duplicate property can be removed from the `.a`
rule. This results in the shortest outcome, however, it is depenendent on the
selector (`.a`) being shorter than the properties being de-duplicated
(`transition-duration:.3s` in this case).
