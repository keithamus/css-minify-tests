# Vue.js-specific styling syntax

The CSS in this test uses Vue.js specific features that are not part of the
CSS spec. `v-bind` is a macro that gets replaced with a reference to a
dynamically generated custom property in the DOM assigned to a reactive value.
`:slotted()` allows targeting elements passed in to a Vue component's slot.
`:deep` allows Vue's scoped styles to target elements in child components.
`:global` allows a rule in side of a `<style scoped>` block to become global
instead of being scoped to that specific component.

* https://vuejs.org/api/sfc-css-features.html
