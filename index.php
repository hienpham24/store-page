<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Candy Paper Co.</title>

  <!-- Google Fonts: Playfair Display (serif heading) + Nunito (sans-serif body) -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Momo+Signature&family=Nunito:ital,wght@0,200..1000;1,200..1000&display=swap" rel="stylesheet">
  <!-- Bootstrap 5 CSS -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
  <!-- Custom styles -->
  <link rel="stylesheet" href="css/main.css" />
</head>

<body>
  <!-- NAVBAR -->
  <nav class="navbar navbar-expand-md">
    <div class="container-lg">

      <!-- Brand -->
      <a class="navbar-brand" href="index.php">
        <span class="brand"></span>
        Candy Paper Co.
      </a>

      <!-- Hamburger toggle -->
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNav"
        aria-controls="mainNav"
        aria-expanded="false"
        aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- Nav links -->
      <div class="collapse navbar-collapse" id="mainNav">
        <ul class="navbar-nav ms-auto align-items-md-center gap-1">

          <li class="nav-item">
            <a class="nav-link active" href="index.php">Home</a>
          </li>

          <li class="nav-item">
            <a class="nav-link" href="#">About</a>
          </li>

          <li class="nav-item">
            <a class="nav-link" href="#">Contact</a>
          </li>

          <!-- Select Product Dropdown -->
          <li class="nav-item dropdown">
            <a
              class="nav-link dropdown-toggle"
              href="#"
              id="product-dropdown"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"> Select Product</a>

            <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="product-dropdown">
              <li>
                <a class="dropdown-item active-filter" href="#" data-type="all">
                  All Products
                </a>
              </li>
              <li>
                <hr class="dropdown-divider" />
              </li>
              <li>
                <a class="dropdown-item" href="#" data-type="notebooks">
                  Notebooks
                </a>
              </li>
              <li>
                <a class="dropdown-item" href="#" data-type="pens">
                  Pens &amp; Markers
                </a>
              </li>
              <li>
                <a class="dropdown-item" href="#" data-type="stickers">
                  Stickers &amp; Washi
                </a>
              </li>
            </ul>
          </li>

        </ul>
      </div>
    </div>
  </nav>

  <!-- HERO -->
  <div class="hero">
    <div class="container-lg">
      <h1>Kawaii Stationery!</h1>
      <p class="lead">
        Adorable notebooks, dreamy pens, and the cutest washi tape &amp;
        stickers on the internet. Designed to make every desk sparkle.
      </p>
      <hr />
      <p class="sub">
        Free shipping on orders over $35 · New arrivals every Friday.
      </p>
      <a href="#catalog" class="btn-hero mt-3 d-inline-block text-decoration-none">
        Shop Now
      </a>
    </div>
  </div>

  <!-- CATALOG -->
  <main class="container-lg pb-4" id="catalog">

    <!-- Section heading -->
    <div class="section-header">
      <h2>Products</h2>
      <span class="deco-line"></span>
    </div>

    <!-- Filter pills -->
    <div class="filter-pills" role="group" aria-label="Product filter">
      <button class="pill active" data-type="all"> All</button>
      <button class="pill" data-type="notebooks"> Notebooks</button>
      <button class="pill" data-type="pens"> Pens &amp; Markers</button>
      <button class="pill" data-type="stickers"> Stickers &amp; Washi</button>
    </div>


    <!-- Product grid -->
    <div id="product-grid" aria-live="polite"></div>


  </main>

  <!-- FOOTER -->
  <footer>
    <div class="container-lg">
      <div class="row gy-4">

        <div class="col-12 col-sm-5">
          <h5>Candy Paper Co.</h5>
          <p>
            Spreading joy one sticker at a time. We curate the cutest stationery
            from around the world and deliver it straight to your door.
          </p>
        </div>

        <div class="col-6 col-sm-3 offset-sm-1">
          <h5>Shop</h5>
          <ul>
            <li><a href="#">All Products</a></li>
            <li><a href="#">Notebooks</a></li>
            <li><a href="#">Pens &amp; Markers</a></li>
            <li><a href="#">Stickers &amp; Washi</a></li>
          </ul>
        </div>

        <div class="col-6 col-sm-3">
          <h5>Social Media</h5>
          <ul>
            <li><a href="#"> Facebook</a></li>
            <li><a href="#"> Instagram</a></li>
            <li><a href="#"> Twitter / X</a></li>
            <li><a href="#"> TikTok</a></li>
          </ul>
        </div>

      </div>

      <div class="footer-bottom">
        &copy; <?php echo date('Y'); ?> Candy Paper Co. · All rights reserved
      </div>
    </div>
  </footer>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
  <script src="js/main.js"></script>

</body>

</html>