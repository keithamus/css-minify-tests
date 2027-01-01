# Keep the zero-length flex basis

`flex: 0 0 0px` shortens to `flex: 0 0 0`. The third zero is the basis.
Omitting it would set the basis to `0%`, which resolves to `content` when the
flex container's main size is indefinite. See the [CSSWG resolution].

[CSSWG resolution]: https://github.com/w3c/csswg-drafts/issues/5742#issuecomment-5120741577
