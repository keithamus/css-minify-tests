# Nesting with extending parental reference

The first `&` shown is optional and can be removed. The second refers to the
nested chain of selectors leading to that point. Though it looks like you could
potentially get a shorter selector with `.p,.q{.b>.a{color:red}}`, that would
change the target from allowing `<div class="p b"><div class="a">` to requiring
`<div class="p"><div class="b"><div class="a">`. The `expected.css` is the
shortest representation that does not potentially change the cascade.
