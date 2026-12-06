# Nest adjacent selectors with the same parent first before merging

In this test, there are many adjacent selectors that can be nested, and there is
a `margin:0` shared that could be merged, but would result in a larger output.
The `nav:is(.a,.b,.c,.d){` if nested as `nav{&.a,&.b,&.c,&.d{` is also longer.
