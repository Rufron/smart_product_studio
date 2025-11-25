# Manual Test Checklist

1. **Install & Start**
   - Run `npm install` then `npm run dev`.
   - Open `http://localhost:5173/#/login`.
2. **Login Flow**
   - Use DummyJSON demo credentials `emilys / emilyspass`.
   - Ensure login succeeds and you are redirected to `/#/products`.
3. **Session Persistence**
   - After logging in, refresh the page; confirm you stay on the products list and `localStorage` contains `ps_app_token` and `ps_app_user`.
4. **Product Listing**
   - Observe that products load with thumbnails; try the search bar and verify results update after typing.
   - Change categories via the dropdown and ensure the grid updates accordingly.
5. **Auth Headers**
   - Open devtools Network tab, add a product (next step) or delete one, and verify the `Authorization: Bearer <token>` header is present.
6. **Add Product**
   - Click "Add New Product".
   - Fill out the form (title, price, stock at minimum) and submit.
   - Confirm you are taken to the product detail screen and the new product appears at the top of the list after returning.
7. **Product Detail & Delete**
   - From the list, open an existing product.
   - Confirm details (price, stock, rating) render and the Delete button removes the product and returns to `/products`.
8. **Logout**
   - Click Logout in the header.
   - Ensure you are redirected to `/login` and refreshing no longer keeps you authenticated.
