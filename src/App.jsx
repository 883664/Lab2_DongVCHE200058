import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  Container,
  Navbar,
  Nav,
  Badge,
  Button,
  Row,
  Col,
  Card,
  Modal,
} from "react-bootstrap";

// ── Data ──────────────────────────────────────────────────────────────────────
const PRODUCTS = [
  {
    id: 1,
    name: "Linen Blazer",
    price: 89,
    category: "Men",
    img: "https://images.unsplash.com/photo-1594938298603-c8148c4b4053?w=400&q=80",
    tag: "New",
  },
  {
    id: 2,
    name: "Slim Chinos",
    price: 55,
    category: "Men",
    img: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&q=80",
    tag: "",
  },
  {
    id: 3,
    name: "Oxford Shirt",
    price: 45,
    category: "Men",
    img: "https://images.unsplash.com/photo-1602810316693-3667c854239a?w=400&q=80",
    tag: "Sale",
  },
  {
    id: 4,
    name: "Wrap Dress",
    price: 72,
    category: "Women",
    img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80",
    tag: "New",
  },
  {
    id: 5,
    name: "Trench Coat",
    price: 130,
    category: "Women",
    img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&q=80",
    tag: "",
  },
  {
    id: 6,
    name: "Silk Blouse",
    price: 62,
    category: "Women",
    img: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400&q=80",
    tag: "Sale",
  },
];

// ── Sub-components ─────────────────────────────────────────────────────────────
function ProductCard({ product, onAddToCart }) {
  return (
    <Card className="product-card h-100 border-0 shadow-sm">
      <div className="product-img-wrap position-relative overflow-hidden">
        <Card.Img
          variant="top"
          src={product.img}
          alt={product.name}
          className="product-img"
        />
        {product.tag && (
          <span
            className={`product-badge ${product.tag === "Sale" ? "badge-sale" : "badge-new"}`}
          >
            {product.tag}
          </span>
        )}
        <div className="product-overlay d-flex align-items-end justify-content-center pb-3">
          <Button
            className="btn-quick-add"
            onClick={() => onAddToCart(product)}
          >
            + Add to Cart
          </Button>
        </div>
      </div>
      <Card.Body className="px-3 py-3">
        <p className="product-category mb-1">{product.category}</p>
        <h6 className="product-name mb-1">{product.name}</h6>
        <p className="product-price mb-0">${product.price}</p>
      </Card.Body>
    </Card>
  );
}

function CartModal({ show, onHide, cartItems, onRemove, onClear }) {
  const total = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
  return (
    <Modal show={show} onHide={onHide} centered size="md">
      <Modal.Header closeButton className="border-0 pb-0">
        <Modal.Title className="cart-modal-title">🛒 Your Cart</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {cartItems.length === 0 ? (
          <p className="text-muted text-center py-4">Your cart is empty.</p>
        ) : (
          <>
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="d-flex align-items-center gap-3 mb-3 cart-row"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  width={60}
                  height={60}
                  className="rounded object-fit-cover"
                  style={{ objectFit: "cover" }}
                />
                <div className="flex-grow-1">
                  <p
                    className="mb-0 fw-semibold"
                    style={{ fontSize: "0.9rem" }}
                  >
                    {item.name}
                  </p>
                  <p className="mb-0 text-muted" style={{ fontSize: "0.8rem" }}>
                    ${item.price} × {item.qty}
                  </p>
                </div>
                <span
                  className="fw-bold"
                  style={{ minWidth: 52, textAlign: "right" }}
                >
                  ${item.price * item.qty}
                </span>
                <Button
                  variant="link"
                  className="text-danger p-0 ms-2"
                  onClick={() => onRemove(item.id)}
                >
                  ✕
                </Button>
              </div>
            ))}
            <hr />
            <div className="d-flex justify-content-between fw-bold mb-3">
              <span>Total</span>
              <span>${total}</span>
            </div>
            <Button className="btn-checkout w-100 mb-2">Checkout</Button>
            <Button
              variant="outline-secondary"
              className="w-100"
              size="sm"
              onClick={onClear}
            >
              Clear Cart
            </Button>
          </>
        )}
      </Modal.Body>
    </Modal>
  );
}

// ── Main App ───────────────────────────────────────────────────────────────────
export default function App() {
  const [activeSection, setActiveSection] = useState("Home");
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const totalQty = cartItems.reduce((s, i) => s + i.qty, 0);

  // filter products by section
  const filteredProducts =
    activeSection === "Products"
      ? PRODUCTS
      : activeSection === "Men"
        ? PRODUCTS.filter((p) => p.category === "Men")
        : activeSection === "Women"
          ? PRODUCTS.filter((p) => p.category === "Women")
          : [];

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing)
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i,
        );
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const handleRemove = (id) =>
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  const handleClear = () => setCartItems([]);

  const navLinks = ["Home", "Products", "Men", "Women", "Contact"];

  // ── Render ──
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;500;600&display=swap');

        :root {
          --clr-bg:       #F8F6F2;
          --clr-dark:     #1A1A1A;
          --clr-mid:      #5C5C5C;
          --clr-accent:   #B87333;
          --clr-soft:     #EDE8DF;
          --clr-white:    #FFFFFF;
          --font-display: 'Playfair Display', serif;
          --font-body:    'Inter', sans-serif;
        }

        body { background: var(--clr-bg); font-family: var(--font-body); color: var(--clr-dark); }

        /* ── Navbar ── */
        .sf-navbar { background: var(--clr-white) !important; border-bottom: 1px solid var(--clr-soft); padding: 0 0; }
        .sf-brand  { font-family: var(--font-display); font-size: 1.35rem; letter-spacing: 0.04em; color: var(--clr-dark) !important; }
        .sf-brand span { color: var(--clr-accent); }
        .sf-nav-link {
          font-size: 0.82rem; font-weight: 500; letter-spacing: 0.08em;
          text-transform: uppercase; color: var(--clr-mid) !important;
          padding: 0.5rem 1rem !important; transition: color .2s;
          border-bottom: 2px solid transparent;
        }
        .sf-nav-link:hover, .sf-nav-link.active { color: var(--clr-dark) !important; border-bottom-color: var(--clr-accent); }
        .btn-cart {
          background: var(--clr-dark); color: var(--clr-white); border: none;
          font-size: 0.82rem; font-weight: 600; letter-spacing: 0.06em;
          padding: 0.45rem 1.1rem; border-radius: 2px; transition: background .2s, transform .15s;
          display: flex; align-items: center; gap: 6px; white-space: nowrap;
        }
        .btn-cart:hover { background: var(--clr-accent); transform: translateY(-1px); }
        .cart-badge { background: var(--clr-accent) !important; color: #fff !important; font-size: .65rem; padding: 2px 6px; border-radius: 99px; }

        /* ── Hero ── */
        .hero-section {
          min-height: 88vh; background: linear-gradient(120deg, #EDE8DF 60%, #D6C8B4 100%);
          display: flex; align-items: center; position: relative; overflow: hidden;
        }
        .hero-eyebrow { font-size: 0.72rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--clr-accent); font-weight: 600; margin-bottom: 1rem; }
        .hero-title   { font-family: var(--font-display); font-size: clamp(2.5rem,6vw,4.2rem); line-height: 1.12; color: var(--clr-dark); margin-bottom: 1.4rem; }
        .hero-title em{ color: var(--clr-accent); font-style: italic; }
        .hero-sub     { font-size: 1rem; color: var(--clr-mid); max-width: 400px; line-height: 1.7; margin-bottom: 2rem; }
        .btn-hero-primary {
          background: var(--clr-dark); color: #fff; border: none;
          padding: 0.85rem 2.2rem; font-size: 0.85rem; letter-spacing: 0.1em; text-transform: uppercase;
          border-radius: 2px; font-weight: 600; transition: background .2s, transform .15s;
        }
        .btn-hero-primary:hover { background: var(--clr-accent); transform: translateY(-2px); }
        .btn-hero-ghost {
          background: transparent; color: var(--clr-dark); border: 1.5px solid var(--clr-dark);
          padding: 0.85rem 2rem; font-size: 0.85rem; letter-spacing: 0.1em; text-transform: uppercase;
          border-radius: 2px; font-weight: 600; margin-left: 1rem; transition: all .2s;
        }
        .btn-hero-ghost:hover { background: var(--clr-dark); color: #fff; }
        .hero-image-col { position: relative; }
        .hero-img-main {
          width: 100%; max-width: 480px; border-radius: 4px;
          box-shadow: 24px 24px 0 var(--clr-accent);
          display: block; margin: auto; object-fit: cover; aspect-ratio: 3/4;
        }
        .hero-stat { position: absolute; bottom: 2rem; left: -1rem; background: var(--clr-white); border-radius: 4px; padding: 0.8rem 1.2rem; box-shadow: 0 8px 30px rgba(0,0,0,0.1); }
        .hero-stat-num { font-family: var(--font-display); font-size: 1.6rem; color: var(--clr-accent); line-height: 1; }
        .hero-stat-label { font-size: 0.7rem; color: var(--clr-mid); letter-spacing: 0.08em; text-transform: uppercase; }
        .hero-shape { position: absolute; right: -80px; top: 10%; width: 300px; height: 300px; border-radius: 50%; background: rgba(184,115,51,0.08); pointer-events:none; }

        /* ── Section headings ── */
        .section-eyebrow { font-size: 0.7rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--clr-accent); font-weight: 600; margin-bottom: 0.5rem; }
        .section-title   { font-family: var(--font-display); font-size: clamp(1.6rem, 3vw, 2.2rem); color: var(--clr-dark); }

        /* ── Products ── */
        .products-section { padding: 5rem 0; }
        .product-card { border-radius: 4px !important; transition: transform .25s, box-shadow .25s; background: var(--clr-white) !important; }
        .product-card:hover { transform: translateY(-6px); box-shadow: 0 16px 40px rgba(0,0,0,0.12) !important; }
        .product-img-wrap { height: 300px; }
        .product-img      { width: 100%; height: 100%; object-fit: cover; transition: transform .4s; }
        .product-card:hover .product-img { transform: scale(1.04); }
        .product-overlay  { position: absolute; inset: 0; background: linear-gradient(to top, rgba(26,26,26,0.5) 0%, transparent 50%); opacity: 0; transition: opacity .3s; }
        .product-card:hover .product-overlay { opacity: 1; }
        .product-badge    { position: absolute; top: 12px; left: 12px; font-size: 0.65rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; padding: 4px 10px; border-radius: 2px; }
        .badge-new  { background: var(--clr-accent); color: #fff; }
        .badge-sale { background: #1A1A1A; color: #fff; }
        .btn-quick-add { background: var(--clr-white); color: var(--clr-dark); border: none; font-size: 0.78rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; padding: 0.55rem 1.4rem; border-radius: 2px; transition: background .2s; }
        .btn-quick-add:hover { background: var(--clr-accent); color: #fff; }
        .product-category { font-size: 0.68rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--clr-accent); font-weight: 600; }
        .product-name  { font-size: 0.95rem; font-weight: 600; color: var(--clr-dark); }
        .product-price { font-size: 0.95rem; color: var(--clr-mid); font-weight: 500; }

        /* ── Category pills ── */
        .cat-pill { background: transparent; border: 1.5px solid var(--clr-soft); color: var(--clr-mid); border-radius: 2px; font-size: 0.78rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; padding: 0.45rem 1.2rem; cursor: pointer; transition: all .2s; }
        .cat-pill.active, .cat-pill:hover { background: var(--clr-dark); color: #fff; border-color: var(--clr-dark); }

        /* ── Contact ── */
        .contact-section { padding: 5rem 0; }
        .contact-card { background: var(--clr-white); border: none; border-radius: 4px; padding: 3rem 2.5rem; box-shadow: 0 8px 40px rgba(0,0,0,0.07); }
        .contact-input { border: 1.5px solid var(--clr-soft); border-radius: 2px; padding: 0.75rem 1rem; font-size: 0.88rem; width: 100%; outline: none; transition: border-color .2s; font-family: var(--font-body); }
        .contact-input:focus { border-color: var(--clr-accent); }
        .btn-send { background: var(--clr-dark); color: #fff; border: none; padding: 0.85rem 2.4rem; font-size: 0.82rem; letter-spacing: 0.1em; text-transform: uppercase; font-weight: 600; border-radius: 2px; transition: background .2s; }
        .btn-send:hover { background: var(--clr-accent); }

        /* ── Cart modal ── */
        .cart-modal-title { font-family: var(--font-display); font-size: 1.3rem; }
        .btn-checkout { background: var(--clr-dark); color: #fff; border: none; border-radius: 2px; font-size: 0.85rem; letter-spacing: 0.08em; text-transform: uppercase; font-weight: 600; padding: 0.8rem; transition: background .2s; }
        .btn-checkout:hover { background: var(--clr-accent); }
        .cart-row { border-bottom: 1px solid var(--clr-soft); padding-bottom: 0.75rem; }

        /* ── Footer ── */
        .sf-footer { background: var(--clr-dark); color: rgba(255,255,255,0.55); padding: 2.5rem 0; font-size: 0.78rem; letter-spacing: 0.04em; }
        .sf-footer .brand { font-family: var(--font-display); color: #fff; font-size: 1.1rem; }
        .sf-footer .brand span { color: var(--clr-accent); }

        /* ── Page header ── */
        .page-header { background: var(--clr-soft); padding: 4rem 0 3rem; text-align: center; }
      `}</style>

      {/* ── Navbar ── */}
      <Navbar
        expand="lg"
        className="sf-navbar sticky-top"
        style={{ padding: "0.6rem 0" }}
      >
        <Container>
          <Navbar.Brand
            className="sf-brand me-4"
            onClick={() => setActiveSection("Home")}
            style={{ cursor: "pointer" }}
          >
            SHOP <span>FASHION</span>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="main-nav" />
          <Navbar.Collapse id="main-nav">
            <Nav className="me-auto align-items-lg-center">
              {navLinks.map((link) => (
                <Nav.Link
                  key={link}
                  className={`sf-nav-link ${activeSection === link ? "active" : ""}`}
                  onClick={() => setActiveSection(link)}
                >
                  {link}
                </Nav.Link>
              ))}
            </Nav>
            <button
              className="btn-cart mt-2 mt-lg-0"
              onClick={() => setShowCart(true)}
            >
              🛒 Cart&nbsp;
              <Badge className="cart-badge">{totalQty}</Badge>
            </button>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* ── Home Hero ── */}
      {activeSection === "Home" && (
        <section className="hero-section">
          <div className="hero-shape" />
          <Container>
            <Row className="align-items-center gy-5">
              <Col lg={6} className="order-lg-1 order-2">
                <p className="hero-eyebrow">Summer Collection 2025</p>
                <h1 className="hero-title">
                  Dress with <em>purpose,</em> live with style.
                </h1>
                <p className="hero-sub">
                  Curated essentials for the modern wardrobe — clean
                  silhouettes, premium fabrics, honest pricing.
                </p>
                <div className="d-flex flex-wrap gap-2">
                  <button
                    className="btn-hero-primary"
                    onClick={() => setActiveSection("Products")}
                  >
                    Shop Now
                  </button>
                  <button
                    className="btn-hero-ghost"
                    onClick={() => setActiveSection("Women")}
                  >
                    Women's Edit
                  </button>
                </div>
              </Col>
              <Col lg={6} className="order-lg-2 order-1">
                <div className="hero-image-col">
                  <img
                    className="hero-img-main"
                    src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&q=80"
                    alt="Fashion model"
                  />
                  <div className="hero-stat">
                    <div className="hero-stat-num">200+</div>
                    <div className="hero-stat-label">New Arrivals</div>
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </section>
      )}

      {/* ── Products / Men / Women ── */}
      {["Products", "Men", "Women"].includes(activeSection) && (
        <section className="products-section">
          <Container>
            <div className="text-center mb-5">
              <p className="section-eyebrow">Our Collection</p>
              <h2 className="section-title mb-4">
                {activeSection === "Products"
                  ? "All Products"
                  : activeSection === "Men"
                    ? "Men's Collection"
                    : "Women's Collection"}
              </h2>
              {/* Filter pills */}
              <div className="d-flex justify-content-center gap-2 flex-wrap">
                {["Products", "Men", "Women"].map((cat) => (
                  <button
                    key={cat}
                    className={`cat-pill ${activeSection === cat ? "active" : ""}`}
                    onClick={() => setActiveSection(cat)}
                  >
                    {cat === "Products" ? "All" : cat}
                  </button>
                ))}
              </div>
            </div>
            <Row className="g-4">
              {filteredProducts.map((p) => (
                <Col key={p.id} xs={12} sm={6} lg={4}>
                  <ProductCard product={p} onAddToCart={handleAddToCart} />
                </Col>
              ))}
            </Row>
          </Container>
        </section>
      )}

      {/* ── Contact ── */}
      {activeSection === "Contact" && (
        <section className="contact-section">
          <Container>
            <Row className="justify-content-center">
              <Col md={8} lg={6}>
                <div className="text-center mb-5">
                  <p className="section-eyebrow">Get In Touch</p>
                  <h2 className="section-title">We'd love to hear from you</h2>
                </div>
                <div className="contact-card">
                  <div className="mb-4">
                    <label className="section-eyebrow mb-1 d-block">
                      Full Name
                    </label>
                    <input
                      className="contact-input"
                      type="text"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="section-eyebrow mb-1 d-block">
                      Email
                    </label>
                    <input
                      className="contact-input"
                      type="email"
                      placeholder="you@email.com"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="section-eyebrow mb-1 d-block">
                      Message
                    </label>
                    <textarea
                      className="contact-input"
                      rows={5}
                      placeholder="How can we help?"
                    />
                  </div>
                  <button className="btn-send w-100">Send Message</button>
                </div>
              </Col>
            </Row>
          </Container>
        </section>
      )}

      {/* ── Footer ── */}
      <footer className="sf-footer">
        <Container>
          <Row className="align-items-center">
            <Col md={4} className="mb-3 mb-md-0">
              <div className="brand">
                SHOP <span>FASHION</span>
              </div>
            </Col>
            <Col md={4} className="text-md-center mb-3 mb-md-0">
              © 2025 Shop Fashion. All rights reserved.
            </Col>
            <Col md={4} className="text-md-end">
              <span className="me-3">Instagram</span>
              <span className="me-3">Pinterest</span>
              <span>TikTok</span>
            </Col>
          </Row>
        </Container>
      </footer>

      {/* ── Cart Modal ── */}
      <CartModal
        show={showCart}
        onHide={() => setShowCart(false)}
        cartItems={cartItems}
        onRemove={handleRemove}
        onClear={handleClear}
      />
    </>
  );
}
