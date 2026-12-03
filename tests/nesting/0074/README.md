# Flatten `.t &` when selectors are short

In this test, because the length of the selectors is so short, it is actually
shorter to un-nest the rule to a comma-separate flattened rule. The `.t &`, and
`.d &` become `.t .a,.d .a`. However with longer selectors this should remain
nested for a shorter outcome. See: `nesting/0073` "Retain the nested `.x &`
selector".
