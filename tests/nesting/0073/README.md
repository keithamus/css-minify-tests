# Retain the nested `.x &` selector

Removing the `&` from `.x &` changes the meaning from `.x .fizz` to `.fizz .x`.
Changing `.x &` to `.x&` is also incorrect. The rules must remain nested to have
the shortest outcome, however, that is based on the length of the selectors.
See: `nesting/0074` "Flatten `.t &` when selectors are short".
