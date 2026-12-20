# Remove duplicate selector after normalizing `::before`

After `::before` or `::after` have their extra colon removed they may be
identical to other selectors in a selector list on a rule, and can be
deduplicated.
