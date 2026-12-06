# Re-order `box-shadow` values so hex goes last

The `rgba` color representation can be changed to a 4 digit hex as the shortest
representation. The `0px` can be changed to `0`. The hex color can be moved to
the end, to save a character, as no space would be required to separate it from
the previous lenght value since the `#` token already identifies it.
