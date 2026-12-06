# Don't apply margin shorthand with `:where` separator

In this test the `.foo:where(.x)` is the same level of specificity as `.foo`.
If a minifier moves the `margin-top:1px` above the `.foo:where(.x)`, that would
break the cascade. This makes it unsafe to merge the `.foo` rules and have
`margin:1px 0 0`. It is safe, however, to nest the second rule under the first.
