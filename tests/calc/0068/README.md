# Replace `cqmin` plus `cqmax` with a shorter pair of units

While `cqmin` and `cqmax` are semantically different to `cqi` / `cqb` (as these
are logical units), when added together in equal size, they're equivalent
(`cqmin` will resolve to either `cqi` or `cbq`, and `cqmax` will resolve to the
other). The same is true for `cqw` & `cqh`, so we can use `Ncqi+Ncqb` or
`Ncqw+Ncqh` in place of `Ncqmin+Ncqmax`.
