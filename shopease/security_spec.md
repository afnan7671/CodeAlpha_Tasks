# ShopEase Security Rules Specification

This document details the security model, invariants, testing payloads, and rules definition for ShopEase.

## 1. Data Invariants
- **Product Integrity**: A product must have a valid non-empty name, a non-negative integer price, and a valid seller assignment.
- **User Identity**: A user profile must have a valid name, email, and one of two strict roles: `'customer'` or `'seller'`.
- **Cart/Wishlist Bound**: User cart and wishlist updates must be linked strictly to valid user IDs, protecting state persistence.

## 2. The "Dirty Dozen" Payloads (Deny Cases)
We test these 12 invalid payloads against our security rules to ensure they are successfully rejected.

1. **Junk Product Price**: Product with negative price (`price: -100`).
2. **Missing Product Name**: Product payload missing the name field.
3. **Invalid Product ID**: Product ID using disallowed special characters (`id: "prod_##$!"`).
4. **Invalid User Role**: User registering with a fake role (`role: "superadmin"`).
5. **Junk User Name**: User payload with exceptionally long name (> 500 characters).
6. **Cart ID Mismatch**: Cart payload with missing `userId`.
7. **Wishlist with Map instead of Array**: Wishlist where `productIds` is formatted as an object/map.
8. **Seller Profile without Shop Name**: Seller payload containing no shop information.
9. **Junk Order Total**: Order with negative total price (`total: -50`).
10. **Order without Customer ID**: Order missing `customerId` field.
11. **Malicious ID Injection**: Trying to inject an ID over 1000 characters.
12. **System Parameter Hijacking**: Trying to set unvalidated arbitrary attributes on Product.

## 3. Test Runner Definition
We declare our test specifications verifying that all malformed or unauthorized operations are caught.
