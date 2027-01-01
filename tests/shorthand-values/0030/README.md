# Omit the default zero-percentage flex-basis

`flex` defaults are `flex-grow:1;flex-shrink:1;flex-basis:0%`, setting `flex` to
a single number only impacts the `flex-grow` value, so `flex: 0` sets flex-grow
to `0` but still defaults flex-shrink to `1`, and flex-basis to `0%`. Therefore
`flex: 0 1 0%` can be shortened to just `flex: 0`.
