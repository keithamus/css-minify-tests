# A nested `& &` selector must be kept

If the nested `& &` selector is converted to `&` or `&&`, then the meaning is
changed from `ul ul` to just `ul` which is incorrect and would override the
`color:red` property.
