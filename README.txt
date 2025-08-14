TrailSeat™ Storefront (Static HTML/CSS/JS)
=================================================

Files:
- index.html     → Home page (hero, features, featured products)
- products.html  → Product listing with Add to Cart
- cart.html      → Shopping cart (edit quantities, remove, totals)
- checkout.html  → PayPal checkout
- styles.css     → Shared styles
- script.js      → Cart logic + rendering + helpers
- /img           → Lightweight SVG placeholders

How to run:
1) Open index.html in a browser, or serve the folder with any static host.
2) In checkout.html, replace the PayPal script tag `client-id=REPLACE_WITH_YOUR_CLIENT_ID`
   with your real PayPal client id (use 'sb' for sandbox testing).
3) Totals and items are built client-side. For production, verify/order-create on a server.

Enjoy! 
