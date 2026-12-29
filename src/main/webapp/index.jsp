<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#080a09">
  <meta name="description" content="Discover considered essentials, modern technology and everyday favourites at NovaMart.">
  <title>NovaMart — Discover your next favourite</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div class="announcement"><span>LIMITED-TIME OFFER</span> Get up to <strong>50% OFF</strong> on selected favourites. <a href="#offers">Shop the offer <i class="fa-solid fa-arrow-right"></i></a></div>
  <header class="site-header">
    <div class="header-inner">
      <a class="brand" href="#" aria-label="NovaMart home"><span class="brand-mark"><i class="fa-solid fa-n"></i></span><span>nova<span class="brand-light">mart.</span></span></a>
      <nav class="main-nav" aria-label="Main navigation">
        <a class="nav-link active" href="#">Home</a>
        <a class="nav-link" href="#categories">Categories</a>
        <a class="nav-link" href="#products">Discover</a>
        <a class="nav-link" href="#offers">Offers</a>
      </nav>
      <div class="header-actions">
        <label class="search-box" for="productSearch"><i class="fa-solid fa-magnifying-glass"></i><input id="productSearch" type="search" placeholder="Search anything..." autocomplete="off"><kbd>⌘ K</kbd></label>
        <button class="round-action theme-toggle" id="themeToggle" aria-label="Toggle colour theme"><i class="fa-regular fa-moon"></i></button>
        <button class="round-action wishlist-shortcut" id="wishlistShortcut" aria-label="Show wishlist"><i class="fa-regular fa-heart"></i><span class="action-count" id="wishlistCount">0</span></button>
        <button class="cart-button" id="openCart" aria-label="Open shopping bag"><i class="fa-solid fa-bag-shopping"></i><span>Bag</span><b id="cartCount">0</b></button>
        <button class="round-action menu-toggle" id="menuToggle" aria-label="Open menu"><i class="fa-solid fa-bars"></i></button>
      </div>
    </div>
    <nav class="mobile-nav" id="mobileNav" aria-label="Mobile navigation">
      <a href="#categories">Categories</a><a href="#products">Discover</a><a href="#offers">Offers</a>
    </nav>
  </header>

  <main>
    <section class="hero wrap">
      <div class="hero-copy">
        <div class="eyebrow"><span class="eyebrow-line"></span> A FRESH TAKE ON EVERYDAY</div>
        <h1>Good things.<br><em>Great finds.</em></h1>
        <p>Discover the little upgrades and big favourites that make every day feel a little more you.</p>
        <div class="hero-ctas"><a class="button button-dark" href="#products">Explore the edit <i class="fa-solid fa-arrow-up-right-from-square"></i></a><a class="text-link" href="#categories">Browse categories <i class="fa-solid fa-arrow-right"></i></a></div>
        <div class="hero-proof"><div class="proof-avatars"><img src="https://randomuser.me/api/portraits/women/44.jpg" alt=""><img src="https://randomuser.me/api/portraits/men/32.jpg" alt=""><img src="https://randomuser.me/api/portraits/women/68.jpg" alt=""></div><div><strong>Loved by curious shoppers</strong><span>Find something worth keeping.</span></div></div>
      </div>
      <div class="hero-art">
        <img class="hero-main-image" src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1100&q=85" alt="Minimal watch and considered everyday accessories">
        <div class="hero-image-tag"><span class="tag-dot"></span> THE EVERYDAY EDIT <small>VOL. 01 / 2026</small></div>
        <div class="hero-floating"><span>01</span><div><b>Find your<br>new favourite.</b><small>Curated for good living</small></div><i class="fa-solid fa-arrow-up-right-from-square"></i></div>
      </div>
      <div class="hero-side-note">CURATED WITH CARE · MADE FOR YOU</div>
    </section>

    <section class="trust-strip wrap" aria-label="Shopping benefits">
      <div><i class="fa-solid fa-box-open"></i><span><b>Carefully picked</b><small>Quality-first finds</small></span></div>
      <div><i class="fa-solid fa-truck-fast"></i><span><b>Easy delivery</b><small>To your doorstep</small></span></div>
      <div><i class="fa-solid fa-arrow-rotate-left"></i><span><b>Easy returns</b><small>Shop with confidence</small></span></div>
      <div><i class="fa-solid fa-headset"></i><span><b>Here to help</b><small>Support when you need it</small></span></div>
    </section>

    <section class="section wrap" id="categories">
      <div class="section-heading"><div><div class="eyebrow">A WORLD OF GOOD FINDS</div><h2>What are you <em>into?</em></h2></div><p>Explore a little. Find a lot.</p></div>
      <div class="category-grid" id="categoryGrid"></div>
    </section>

    <section class="section products-section" id="products">
      <div class="wrap">
        <div class="section-heading product-heading"><div><div class="eyebrow">THE GOOD STUFF</div><h2>Picked for <em>you.</em></h2></div><a class="text-link" href="#products" id="showAllProducts">View all products <i class="fa-solid fa-arrow-right"></i></a></div>
        <div class="product-toolbar"><div class="filter-pills" id="filterPills"><button class="filter-pill active" data-filter="all">All finds</button><button class="filter-pill" data-filter="audio">Audio</button><button class="filter-pill" data-filter="wearables">Wearables</button><button class="filter-pill" data-filter="gaming">Tech</button><button class="filter-pill" data-filter="fashion">Style</button><button class="filter-pill" data-filter="home">Home</button></div><span class="results-count" id="resultsCount">06 products</span></div>
        <div class="product-grid" id="productGrid" aria-live="polite"></div>
        <div class="empty-state" id="emptyState" hidden><i class="fa-solid fa-magnifying-glass"></i><h3>No finds just yet</h3><p>Try another search or explore all products.</p><button class="button button-dark" id="clearSearch">Show everything</button></div>
      </div>
    </section>

    <section class="feature-banner offer-banner wrap" id="offers">
      <div class="feature-image"><img src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1100&q=85" alt="Laptop and everyday tech essentials featured in the NovaMart sale"></div>
      <div class="feature-copy offer-copy"><div class="eyebrow"><span class="eyebrow-line"></span> THE NOVAMART MEGA OFFER</div><div class="offer-kicker">SELECTED FINDS · LIMITED-TIME DEAL</div><h2>Big finds.<br><em>Half the price.</em></h2><div class="offer-discount"><strong>50%</strong><span>OFF</span></div><p>Give your everyday a refresh. Enjoy up to 50% off selected tech, accessories and lifestyle favourites.</p><a href="#products" class="button button-light">Shop 50% off deals <i class="fa-solid fa-arrow-right"></i></a><span class="feature-index">SELECTED PRODUCTS · WHILE STOCKS LAST</span></div>
    </section>

    <section class="section wrap love-section">
      <div class="section-heading"><div><div class="eyebrow">KIND WORDS, GOOD FINDS</div><h2>A little <em>love.</em></h2></div><p>Good experiences are always in style.</p></div>
      <div class="testimonial-grid" id="testimonialList"></div>
    </section>

    <section class="newsletter wrap">
      <div class="newsletter-mark"><i class="fa-regular fa-envelope"></i></div>
      <div><div class="eyebrow">A NOTE FROM US</div><h2>Good finds, <em>in your inbox.</em></h2><p>Get first looks, fresh edits and a little inspiration. No noise.</p></div>
      <form id="newsletterForm" class="newsletter-form"><label class="sr-only" for="newsEmail">Email address</label><input type="email" id="newsEmail" placeholder="Your email address" required><button type="submit" aria-label="Subscribe"><i class="fa-solid fa-arrow-right"></i></button><span id="newsletterMessage" role="status"></span></form>
    </section>
  </main>

  <footer class="site-footer">
    <div class="wrap footer-main"><div class="footer-brand"><a class="brand" href="#"><span class="brand-mark"><i class="fa-solid fa-n"></i></span><span>nova<span class="brand-light">mart.</span></span></a><p>Good things for the everyday.<br>Discover more of what you love.</p></div><div class="footer-column"><b>Discover</b><a href="#categories">Categories</a><a href="#products">New arrivals</a><a href="#offers">Featured edit</a></div><div class="footer-column"><b>We're here</b><a href="#footer">Help & support</a><a href="#footer">Shipping & returns</a><a href="mailto:hello@novamart.example">Get in touch</a></div><div class="footer-social"><b>Follow the good stuff</b><div><a href="#footer" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a><a href="#footer" aria-label="Pinterest"><i class="fa-brands fa-pinterest-p"></i></a><a href="#footer" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a></div></div></div>
    <div class="wrap footer-bottom"><span>© 2026 NovaMart. Made for everyday discovery.</span><span>Thoughtful finds. Better living.</span></div>
  </footer>

  <div class="drawer-backdrop" id="drawerBackdrop"></div>
  <aside class="cart-drawer" id="cartDrawer" aria-label="Shopping bag" aria-hidden="true">
    <div class="drawer-head"><div><span class="eyebrow">YOUR PICKS</span><h2>Your bag <span id="drawerItemCount">(0)</span></h2></div><button class="round-action" id="closeCart" aria-label="Close cart"><i class="fa-solid fa-xmark"></i></button></div>
    <div class="cart-items" id="cartItems"><div class="cart-empty"><i class="fa-solid fa-bag-shopping"></i><h3>Your bag is taking a break.</h3><p>Add something lovely to get started.</p></div></div>
    <div class="drawer-foot"><div class="subtotal"><span>Subtotal</span><strong id="cartSubtotal">$0</strong></div><p>Shipping and taxes calculated at checkout.</p><button class="button button-dark checkout-button" id="checkoutButton">Continue to checkout <i class="fa-solid fa-arrow-right"></i></button><small>Demo storefront · Checkout is not connected</small></div>
  </aside>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>
  <script src="script.js" defer></script>
</body>
</html>