# Remove rule following extra ending curly brace

If a rule has an extra closing curly brace (`}`), the browser will ignore the
following rule. Since the browser ignores it, it is safe to remove the erroneous
curly brace and the rule that follows it, but not any rules after that.
