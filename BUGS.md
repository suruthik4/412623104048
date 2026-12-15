
# BUGS.md

| # | Function | What the user sees | Cause in the code | Fix | How I found it |
|---|---|---|---|---|---|
| 1 | addToCart | Products are matched incorrectly | Assignment operator used instead of comparison | Changed = to === | Reviewed the find callback and tested adding products |
| 2 | addToCart | Quantity does not increase | Used existing.qty + 1 without assigning the result | Changed to existing.qty += 1 | Added the same product twice |
| 3 | removeFromCart | Multiple cart items are removed | splice was given only one argument | Used splice(index, 1) | Tested removing P04 |
| 4 | removeFromCart | Invalid product ID removes the last item | findIndex returns -1 when no match exists | Added index !== -1 check | Tested removeFromCart("P99") |
| 5 | removeFromCart | Header does not update after removal | renderCart was not called | Called renderCart after removal | Checked the header after removing a product |
| 6 | getCartTotal | Console shows undefined price error | Loop used i <= cart.length | Changed to i < cart.length | Checked the Console error |
| 7 | renderCart | Cart count shows number of product types instead of total units | Used cart.length | Used reduce to calculate total quantity | Added the same product twice |
