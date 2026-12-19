# De-duplicate identical rules after nesting

In this test, the first rule is nested, and the following rules are the exact
same code, but flattened. The code should be de-duplicated and remain nested as
it is a shorter representation. This is dependent on selector length, for
example, if `.foo` was replaced with `a`, then it would be shorter to keep the
flattened version as nesting would be longer.
