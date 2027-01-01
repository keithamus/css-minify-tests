# Keep `var()` out of the `flex` shorthand

If `--g` is missing, only `flex-grow` is invalid at computed value time.
Merging into `flex` would also reset `flex-basis` to `auto`.
`flex: 10px` followed by `flex-grow: var(--g)` still isolates the failure.
