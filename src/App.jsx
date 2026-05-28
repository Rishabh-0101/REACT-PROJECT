import React, { useState, useEffect } from "react";
import "./App.css";
import Student from "./Student";

import {
  FaSearch,
  FaShoppingCart,
  FaHeart,
  FaMoon,
  FaHome,
  FaLaptop,
  FaTshirt,
  FaCouch,
  FaBook,
  FaFootballBall,
  FaMapMarkerAlt,
  FaTimes,
  FaInstagram,
  FaFacebook,
  FaTwitter,
  FaGlobe,
} from "react-icons/fa";

function App() {
  const languages = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "hi", name: "Hindi", flag: "🇮🇳" },
  { code: "fr", name: "French", flag: "🇫🇷" },
  { code: "de", name: "German", flag: "🇩🇪" },
  { code: "es", name: "Spanish", flag: "🇪🇸" },
  { code: "it", name: "Italian", flag: "🇮🇹" },
  { code: "ja", name: "Japanese", flag: "🇯🇵" },
  { code: "ko", name: "Korean", flag: "🇰🇷" },
  { code: "ru", name: "Russian", flag: "🇷🇺" },
  { code: "cn", name: "Chinese", flag: "🇨🇳" },
];
  // ---------------- HERO SLIDER ----------------
  const heroImages = [
    "https://images.unsplash.com/photo-1441986300917-64674bd600d?w=1600",

    "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1600",

    "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600",

    "https://images.unsplash.com/photo-1607082350899-7e105aa886ae?w=1600",

    "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=1600",

    "https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=1600",

    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1600",

    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1600",

    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1600",
  ];

  const iphoneImages = [
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1600",

    "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=1600",

    "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=1600",

    "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=1600",

    "https://images.unsplash.com/photo-1567581935884-3349723552ca?w=1600",

    "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=1600",
  ];

  const laptopImages = [
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1600",

    "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?w=1600",

    "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1600",

    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1600",

    "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1600",

    "https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=1600",
  ];

  const [laptopSlide, setLaptopSlide] = useState(0);

  const [currentSlide, setCurrentSlide] = useState(0);
  const [iphoneSlide, setIphoneSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === heroImages.length - 1 ? 0 : prev + 1,
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const laptopInterval = setInterval(() => {
      setLaptopSlide((prev) =>
        prev === laptopImages.length - 1 ? 0 : prev + 1,
      );
    }, 2500);

    return () => clearInterval(laptopInterval);
  }, []);

  useEffect(() => {
    const iphoneInterval = setInterval(() => {
      setIphoneSlide((prev) =>
        prev === iphoneImages.length - 1 ? 0 : prev + 1,
      );
    }, 2500);

    return () => clearInterval(iphoneInterval);
  }, []);

  // ---------------- PRODUCTS ----------------
  const generateProducts = () => [
    {
      id: 1,
      name: "Wireless Bluetooth Headphones",
      price: 1999,
      oldPrice: 2999,
      rating: 4.5,
      category: "electronics",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 2499,
      oldPrice: 3499,
      rating: 4.3,
      category: "electronics",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
    },
    {
      id: 3,
      name: "Gaming Mouse",
      price: 899,
      oldPrice: 1499,
      rating: 4.4,
      category: "electronics",
      image:
        "https://images.unsplash.com/photo-1527814050087-3793815479db?w=800",
    },
    {
      id: 4,
      name: "Men Casual Shirt",
      price: 799,
      oldPrice: 1299,
      rating: 4.1,
      category: "fashion",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
    },
    {
      id: 5,
      name: "Women Handbag",
      price: 1499,
      oldPrice: 2499,
      rating: 4.6,
      category: "fashion",
      image:
        "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=800",
    },
    {
      id: 6,
      name: "Running Shoes",
      price: 2299,
      oldPrice: 3499,
      rating: 4.7,
      category: "fashion",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
    },
    {
      id: 7,
      name: "Modern Sofa",
      price: 8999,
      oldPrice: 11999,
      rating: 4.7,
      category: "home",
      image:
        "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800",
    },
    {
      id: 8,
      name: "Wooden Chair",
      price: 2499,
      oldPrice: 3999,
      rating: 4.4,
      category: "home",
      image:
        "https://images.unsplash.com/photo-1503602642458-232111445657?w=800",
    },
    {
      id: 9,
      name: "Java Programming Book",
      price: 699,
      oldPrice: 999,
      rating: 4.8,
      category: "books",
      image:
        "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800",
    },
    {
      id: 10,
      name: "Football",
      price: 899,
      oldPrice: 1399,
      rating: 4.2,
      category: "sports",
      image:
        "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=800",
    },

    // 30 extra products
    ...Array.from({ length: 30 }, (_, i) => {
      const categories = ["electronics", "fashion", "home", "books", "sports"];

      const category = categories[i % 5];

      const productsData = {
        electronics: [
          {
            name: "Wireless Earbuds",
            image:
              "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
          },

          {
            name: "Gaming Laptop",
            image:
              "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
          },

          {
            name: "iPhone 16 Pro",
            image:
              "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800",
          },

          {
            name: "Bluetooth Speaker",
            image:
              "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=800",
          },

          {
            name: "Smart Watch",
            image:
              "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
          },

          {
            name: "DSLR Camera",
            image:
              "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800",
          },
        ],

        fashion: [
          {
            name: "Women Handbag",
            image:
              "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800",
          },

          {
            name: "Nike Shoes",
            image:
              "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
          },

          {
            name: "Leather Jacket",
            image:
              "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
          },

          {
            name: "Stylish Hoodie",
            image:
              "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800",
          },

          {
            name: "Trolley Bag",
            image:
              "https://images.unsplash.com/photo-1581553680321-4fffae59fccd?w=800",
          },

          {
            name: "Casual T-Shirt",
            image:
              "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800",
          },
        ],

        home: [
          {
            name: "Modern Sofa",
            image:
              "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800",
          },

          {
            name: "Dining Table",
            image:
              "https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=800",
          },

          {
            name: "Wooden Chair",
            image:
              "https://images.unsplash.com/photo-1503602642458-232111445657?w=800",
          },

          {
            name: "Wall Clock",
            image:
              "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=800",
          },

          {
            name: "Bed Lamp",
            image:
              "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800",
          },

          {
            name: "Kitchen Rack",
            image:
              "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800",
          },
        ],

        books: [
          {
            name: "Java Programming",
            image:
              "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800",
          },

          {
            name: "React Guide",
            image:
              "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=800",
          },

          {
            name: "Python Basics",
            image:
              "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800",
          },

          {
            name: "Web Development",
            image:
              "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800",
          },

          {
            name: "Data Structures",
            image:
              "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800",
          },

          {
            name: "AI Fundamentals",
            image:
              "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800",
          },
        ],

        sports: [
          {
            name: "Football",
            image:
              "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=800",
          },

          {
            name: "Cricket Bat",
            image:
              "https://images.unsplash.com/photo-1624880357913-a8539238245b?w=800",
          },

          {
            name: "Gym Dumbbells",
            image:
              "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800",
          },

          {
            name: "Tennis Racket",
            image:
              "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800",
          },

          {
            name: "Basketball",
            image:
              "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800",
          },

          {
            name: "Sports Shoes",
            image:
              "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
          },
        ],
      };
      
      const selectedProduct =
        productsData[category][i % productsData[category].length];

      return {
        id: i + 11,

        name: selectedProduct.name,

        price: Math.floor(Math.random() * 3000) + 500,

        oldPrice: Math.floor(Math.random() * 5000) + 3500,

        rating: (Math.random() * 2 + 3).toFixed(1),

        category,

        image: selectedProduct.image,
      };
    }),
  ];

  // ---------------- STATES ----------------
  const [products, setProducts] = useState(generateProducts());
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("en");
  const [category, setCategory] = useState("all");
  const [darkMode, setDarkMode] = useState(false);

  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const [showCart, setShowCart] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);

  const [orders, setOrders] = useState([]);
  const [showOrders, setShowOrders] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  // ---------------- BUY NOW ----------------
  const text = {
  en: {
    home: "Home",
    electronics: "Electronics",
    fashion: "Fashion",
    books: "Books",
    sports: "Sports",
    welcome: "Welcome to Amazon Store",
    shop: "Shop Best Products Online",
  },

  hi: {
    home: "होम",
    electronics: "इलेक्ट्रॉनिक्स",
    fashion: "फैशन",
    books: "किताबें",
    sports: "स्पोर्ट्स",
    welcome: "अमेज़न स्टोर में आपका स्वागत है",
    shop: "ऑनलाइन बेहतरीन प्रोडक्ट खरीदें",
  },

  fr: {
    home: "Accueil",
    electronics: "Électronique",
    fashion: "Mode",
    books: "Livres",
    sports: "Sports",
    welcome: "Bienvenue sur Amazon Store",
    shop: "Achetez les meilleurs produits en ligne",
  },
};  
  const buyNow = (product) => {
    if (!isLoggedIn) {
      alert("Please Sign In First");
      setShowLogin(true);
      return;
    }

    const orderItem = {
      ...product,
      orderDate: new Date().toLocaleString(),
    };

    setOrders([...orders, orderItem]);

    alert(`${product.name} Ordered Successfully`);
  };

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  // ---------------- DARK MODE ----------------
  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  useEffect(() => {
    const interval = setInterval(() => {
      setProducts(generateProducts());
    }, 180000); // 3 minutes

    return () => clearInterval(interval);
  }, []);

  // ---------------- FILTER ----------------
  const filteredProducts = products.filter((product) => {
    const matchSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory = category === "all" || product.category === category;

    return matchSearch && matchCategory;
  });

  const totalCost = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0,
  );

  // ---------------- CART ----------------//
  const addToCart = (product) => {
    const exists = cart.find((item) => item.id === product.id);

    if (exists) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        ),
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // ---------------- WISHLIST ----------------
  const addToWishlist = (product) => {
    const exists = wishlist.find((item) => item.id === product.id);

    if (!exists) {
      setWishlist([...wishlist, product]);
    }
  };

  const removeFromWishlist = (id) => {
    setWishlist(wishlist.filter((item) => item.id !== id));
  };

  return (
    <>
      {/* HEADER */}
      <header className="amazon-header">
        <div className="logo-box">
          <h1>amazon.in</h1>
        </div>

        <div className="location-box">
          <FaMapMarkerAlt />
          <div>
            <small>Deliver to</small>
            <strong>India</strong>
          </div>
        </div>

        <div className="search-box">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="all">All</option>
            <option value="electronics">Electronics</option>
            <option value="fashion">Fashion</option>
            <option value="home">Home</option>
            <option value="books">Books</option>
            <option value="sports">Sports</option>
          </select>

          <input
            type="text"
            placeholder="Search Amazon products"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button>
            <FaSearch />
          </button>
        </div>

        <div className="header-icons">
          <button onClick={() => setShowOrders(true)}>
            Orders
            <span>{orders.length}</span>
          </button>

          <button onClick={() => setShowLogin(true)}>
            {isLoggedIn ? "Account" : "Sign In"}
          </button>
          <button onClick={() => setDarkMode(!darkMode)}>
            <FaMoon />
          </button>

          <button onClick={() => setShowWishlist(true)}>
            <FaHeart />
            <span>{wishlist.length}</span>
          </button>

          <button onClick={() => setShowCart(true)}>
            <FaShoppingCart />
            <span>{cart.length}</span>
          </button>
        </div>
      </header>

      {/* NAVBAR */}
      <nav className="sub-navbar">
        <button onClick={() => setCategory("all")}>
          <FaHome /> {text[language].home}
        </button>

        <div className="language-selector">
  <FaGlobe />

  <select
    value={language}
    onChange={(e) => setLanguage(e.target.value)}
  >
    {languages.map((lang) => (
      <option key={lang.code} value={lang.code}>
        {lang.flag} {lang.name}
      </option>
    ))}
  </select>
</div>

        <button onClick={() => setCategory("electronics")}>
          <FaLaptop /> {text[language].electronics}
        </button>

        <button onClick={() => setCategory("fashion")}>
          <FaTshirt /> {text[language].fashion}
        </button>

        <button onClick={() => setCategory("home")}>
          <FaCouch /> Home
        </button>

        <button onClick={() => setCategory("books")}>
          <FaBook /> {text[language].books}
        </button>

        <button onClick={() => setCategory("sports")}>
          <FaFootballBall /> {text[language].sports}
        </button>
      </nav>

      {/* HERO SLIDER */}
      <section className="hero-slider">
        <img src={heroImages[currentSlide]} alt="" className="hero-image" />

        <div className="hero-overlay">
          <h1>{text[language].welcome}</h1>

<p>{text[language].shop}</p>
        </div>
      </section>

      <div className="top-three-products">
        <div className="top-product-card">
          <img
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000"
            alt="Earbuds"
          />
        </div>

        <div className="top-product-card">
          <img
            src="https://images.unsplash.com/photo-1581553680321-4fffae59fccd?w=1000"
            alt="Trolley Bag"
          />
        </div>

        <div className="top-product-card">
          <img
            src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1000"
            alt="iPhone  16"
          />
        </div>
      </div>

      {/* PRODUCTS */}
      <main className="main-container">
        <h2>Popular Products</h2>

        <div className="products-grid">
          {filteredProducts.map((product, index) => (
            <React.Fragment key={product.id}>
              {/* BIG LAPTOP SLIDER */}

              {index === 15 && (
                <>
                  {/* BIG LEFT IMAGE */}

                  <div className="big-side-banner">
                    <img
                      src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1600&auto=format&fit=crop"
                      alt="Big Laptop"
                      className="big-side-banner-image"
                    />
                  </div>

                  {/* RIGHT SIDE LAPTOP SLIDER */}

                  <div className="laptop-slider">
                    <img
                      src={`${laptopImages[laptopSlide]}&auto=format&fit=crop&q=80`}
                      alt="Laptop Banner"
                      className="laptop-slider-image"
                    />
                  </div>
                </>
              )}

              {/* SKIP 13,14,15 PRODUCTS HERE */}

              {index !== 15 && (
                <Student
                  product={product}
                  addToCart={addToCart}
                  addToWishlist={addToWishlist}
                  buyNow={buyNow}
                />
              )}
            </React.Fragment>
          ))}

          {/* ADD PRODUCTS 13,14,15 AGAIN IN NEXT ROW */}

          {filteredProducts.slice(15, 18).map((product) => (
            <Student
              product={product}
              addToCart={addToCart}
              addToWishlist={addToWishlist}
              buyNow={buyNow}
            />
          ))}
        </div>
      </main>

      {/* FULL PAGE CART */}
      {showCart && (
        <div className="full-page-panel">
          <button className="close-btn" onClick={() => setShowCart(false)}>
            <FaTimes />
          </button>

          <h1>Shopping Cart</h1>

          {cart.map((item) => (
            <div className="panel-item" key={item.id}>
              <img src={item.image} alt="" />

              <div>
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>
                <p>Qty: {item.qty}</p>

                <button onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            </div>
          ))}
          <h2 style={{ marginTop: "25px" }}>Total Cost: ₹{totalCost}</h2>
        </div>
      )}

      {/* FULL PAGE WISHLIST */}
      {showWishlist && (
        <div className="full-page-panel">
          <button className="close-btn" onClick={() => setShowWishlist(false)}>
            <FaTimes />
          </button>

          <h1>Wishlist</h1>

          {wishlist.map((item) => (
            <div className="panel-item" key={item.id}>
              <img src={item.image} alt="" />

              <div>
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>

                <button onClick={() => addToCart(item)}>Add To Cart</button>

                <button onClick={() => removeFromWishlist(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      {/* FULL PAGE ORDERS */}
      {showOrders && (
        <div className="full-page-panel">
          <button className="close-btn" onClick={() => setShowOrders(false)}>
            <FaTimes />
          </button>

          <h1>My Orders</h1>

          {orders.length === 0 ? (
            <h2>No Orders Yet</h2>
          ) : (
            orders.map((item, index) => (
              <div className="panel-item" key={index}>
                <img src={item.image} alt="" />

                <div>
                  <h3>{item.name}</h3>

                  <p>₹{item.price}</p>

                  <p>Ordered On: {item.orderDate}</p>
                </div>
              </div>
            ))
          )}
        </div>
      )}
      {/* LOGIN PANEL */}

      {showLogin && (
        <div className="full-page-panel">
          <button className="close-btn" onClick={() => setShowLogin(false)}>
            <FaTimes />
          </button>

          <div className="login-box">
            <h1>Sign In</h1>

            <input
              type="email"
              placeholder="Enter Email"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
            />

            <input
              type="password"
              placeholder="Enter Password"
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
            />

            <button
              onClick={() => {
                if (user.email && user.password) {
                  setIsLoggedIn(true);
                  setShowLogin(false);

                  alert("Login Successful");
                } else {
                  alert("Fill All Fields");
                }
              }}
            >
              Sign In
            </button>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="amazon-footer">
        <div
          className="back-to-top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
        >
          Back to top
        </div>

        <div className="footer-top">
          <div className="footer-column">
            <h3>Get to Know Us</h3>

            <p>About Amazon</p>
            <p>Careers</p>
            <p>Press Releases</p>
            <p>Amazon Science</p>
          </div>

          <div className="footer-column">
            <h3>Connect with Us</h3>

            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noreferrer"
              className="social-link"
            >
              <FaFacebook /> Facebook
            </a>

            <a
              href="https://www.twitter.com"
              target="_blank"
              rel="noreferrer"
              className="social-link"
            >
              <FaTwitter /> Twitter
            </a>

            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer"
              className="social-link"
            >
              <FaInstagram /> Instagram
            </a>
          </div>

          <div className="footer-column">
            <h3>Make Money with Us</h3>

            <p>Sell on Amazon</p>
            <p>Sell under Amazon Accelerator</p>
            <p>Protect and Build Your Brand</p>
            <p>Amazon Global Selling</p>
            <p>Supply to Amazon</p>
            <p>Become an Affiliate</p>
            <p>Fulfilment by Amazon</p>
            <p>Advertise Your Products</p>
            <p>Amazon Pay on Merchants</p>
          </div>

          <div className="footer-column">
            <h3>Let Us Help You</h3>

            <p>Your Account</p>
            <p>Returns Centre</p>
            <p>Recalls and Product Safety Alerts</p>
            <p>100% Purchase Protection</p>
            <p>Amazon App Download</p>
            <p>Help</p>
          </div>
        </div>

        {/* MIDDLE */}

        <div className="footer-middle">
          <h2>amazon.in</h2>

          <div className="footer-country">
            <span>English</span>
            <span>India</span>
          </div>
        </div>

        {/* BOTTOM SERVICES */}

        <div className="footer-services">
          <div>
            <h4>AbeBooks</h4>
            <p>Books, art & collectibles</p>
          </div>

          <div>
            <h4>Amazon Web Services</h4>
            <p>Scalable Cloud Computing Services</p>
          </div>

          <div>
            <h4>Audible</h4>
            <p>Download Audio Books</p>
          </div>

          <div>
            <h4>IMDb</h4>
            <p>Movies, TV & Celebrities</p>
          </div>

          <div>
            <h4>Shopbop</h4>
            <p>Designer Fashion Brands</p>
          </div>

          <div>
            <h4>Amazon Business</h4>
            <p>Everything For Your Business</p>
          </div>

          <div>
            <h4>Amazon Prime Music</h4>
            <p>
              100 million songs, ad-free <br />
              Over 15 million podcast episodes
            </p>
          </div>
        </div>

        {/* COPYRIGHT */}

        <div className="footer-bottom">
          <p>Conditions of Use & Sale</p>
          <p>Privacy Notice</p>
          <p>Interest-Based Ads</p>

          <span>© 1996-2026, Amazon.com, Inc. or its affiliates</span>
        </div>
      </footer>
    </>
  );
}

export default App;
