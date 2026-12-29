# Store Page Test Checklist

Scope: authenticated store page at `http://localhost:3000/store`.

These are suggested test scenarios. They have not been executed.

## Positive scenarios

- [ ] Confirm a signed-in user sees the expected account name and the wishlist, cart, and orders links.
- [ ] Confirm product cards display names, prices, discounts, ratings, and review counts.
- [ ] Search for an exact product name and verify the matching product appears.
- [ ] Filter by a category (for example, Smartphones) and verify all results belong to it.
- [ ] Select All and verify the category filter is cleared.
- [ ] Sort products by price ascending, price descending, rating, and newest; verify the displayed order.
- [ ] Open a product's details and verify they correspond to the selected product card.
- [ ] Add a product to the cart and verify the UI reflects the change in the cart.
- [ ] Add a product to the wishlist and verify the UI reflects the change in the wishlist.
- [ ] Navigate between product pages and verify the products and current-page indicator update.

## Negative scenarios

- [ ] Search for a query with no matches and verify a clear empty-results state appears without an error.
- [ ] Search using only whitespace and verify the page handles the query sensibly.
- [ ] Open the page with an unsupported category or sort value and verify it falls back safely.
- [ ] Simulate a failed cart request and verify a clear error appears without a false success state.
- [ ] Simulate a failed wishlist request and verify a clear error appears without a false success state.
- [ ] Simulate product-data loading failure and verify the error is communicated rather than presenting a misleading empty catalog.

## Edge-case scenarios

- [ ] Verify pagination at the first page, last page, and during next/previous navigation.
- [ ] Verify attempts to navigate beyond the available pages are handled safely.
- [ ] Verify the last page's product count when the total product count is not evenly divisible by the page size.
- [ ] Search with mixed case, leading/trailing spaces, punctuation, and a long query.
- [ ] Verify sorting when multiple products share the same price or rating.
- [ ] Rapidly activate cart and wishlist actions and verify counts and state remain consistent.
- [ ] Let the session expire on the store page and verify the user is handled appropriately when attempting a protected action.
