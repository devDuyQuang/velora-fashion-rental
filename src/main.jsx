import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Search,
  ShoppingBag,
  Phone,
  Mail,
  UserRound,
  Package,
  Menu,
  X,
  Heart,
  Star,
  Instagram,
  Facebook,
  CreditCard,
  Truck,
  Plus,
  Minus,
  Leaf,
  Trash2,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  SlidersHorizontal,
} from "lucide-react";
import {
  products,
  categories,
  occasions,
  styles,
  occasionStyles,
  occasionAliases,
  brands,
  sizes,
  photo,
  money,
  today,
  returnDate,
  totals,
  itemPrice,
  recoverImage,
} from "./data.js";
import {
  Navigation,
  PitchHome,
  FavoriteButton,
  Brands,
  Membership,
} from "./experience.jsx";
import { AIStylist } from "./ai-stylist.jsx";
import { SupportCenter, supportHref } from "./support-center.jsx";
import "./style.css";

const labels = { rent: "Rent" };
const payments = [
  "QR Bank Transfer",
  "MoMo Wallet",
  "Cash on Delivery (COD)",
];
const go = (path) => {
  location.hash = path;
};
const route = () => location.hash.slice(1) || "/";
function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key)) ?? initial;
      return key === "velora.cart" && Array.isArray(saved)
        ? saved.map(item => ({ ...item, product: products.find(product => product.id === item.product?.id) || item.product }))
        : saved;
    } catch {
      return initial;
    }
  });
  return [
    value,
    (next) => {
      localStorage.setItem(key, JSON.stringify(next));
      setValue(next);
    },
  ];
}
const formatDate = (date) => returnDate(date, 0);

function App() {
  const [path, setPath] = useState(route);
  const [cart, setCart] = useStored("velora.cart", []);
  const [orders, setOrders] = useStored("velora.orders", []);
  const [account, setAccount] = useStored("velora.account", null);
  const [coupon, setCoupon] = useStored("velora.coupon", false);
  const [favorites, setFavorites] = useStored("velora.favorites", []);
  const [plan, setPlan] = useStored("velora.plan", "");
  const rentalCart = cart.filter(item => item.mode === "rent");
  const toggleFavorite = (id) =>
    setFavorites(
      favorites.includes(id)
        ? favorites.filter((i) => i !== id)
        : [...favorites, id],
    );
  const [search, setSearch] = useState(
    () => new URLSearchParams(route().split("?")[1]).get("q") || "",
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [modal, setModal] = useState(null);
  const gridProps = {
    favorites,
    toggleFavorite,
    quick: (product, mode) => setModal({ product, mode }),
  };
  const [notice, setNotice] = useState("");
  React.useEffect(() => {
    const update = (event) => {
      const previousPath = event?.oldURL
        ? new URL(event.oldURL).hash.slice(1)
        : "";
      const nextPath = route();
      const isSupportTabChange =
        previousPath.startsWith("/support/") &&
        nextPath.startsWith("/support/");
      setPath(route());
      setMobile(false);
      setSearchOpen(false);
      if (!isSupportTabChange) window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  React.useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 2500);
    return () => clearTimeout(timer);
  }, [notice]);
  const add = (item, checkout) => {
    const key = [
      item.product.id,
      item.mode,
      item.size,
      item.date,
      item.days,
      item.note || "",
      item.price || "",
      item.backupSize || "",
    ].join(":");
    const existing = cart.find((i) => i.key === key);
    setCart(
      existing
        ? cart.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i))
        : [...cart, { ...item, key, qty: 1 }],
    );
    setModal(null);
    if (checkout) go("/cart");
    else setNotice("Added to your bag");
  };
  const firstRental = !orders.some((order) =>
    order.items.some((item) => item.mode === "rent"),
  );
  const activeCoupon = coupon === "KOL50" && !firstRental ? false : coupon;
  const placeOrder = (recipient, payment) => {
    let code;
    do {
      code = "RTZ" + crypto.randomUUID().slice(0, 8).toUpperCase();
    } while (orders.some((o) => o.code === code));
    setOrders([
      {
        code,
        recipient,
        payment,
        items: rentalCart,
        stage: 0,
        coupon: activeCoupon,
        ...totals(rentalCart, activeCoupon),
        date: new Date().toISOString(),
      },
      ...orders,
    ]);
    setCart(cart.filter(item => item.mode !== "rent"));
    setCoupon(false);
    go("/success/" + code);
  };
  const findProducts = (term) =>
    products.filter((p) => {
      const haystack = normalize(
        [p.name, p.subtitle, p.brand, p.category, p.color, ...p.occasions, ...p.styles].join(
          " ",
        ),
      );
      return normalize(term.trim())
        .split(/\s+/)
        .every((word) => haystack.includes(word));
    });
  const results = findProducts(search);
  const detail = path.match(/^\/product\/(\d+)(?:\/(rent|buy))?$/);
  const product = detail && products.find((p) => p.id === Number(detail[1]));
  const [section, query = ""] = path.split("?");
  let page;
  if (path === "/") page = <PitchHome Grid={Grid} {...gridProps} />;
  else if (["/rent", "/buy", "/collection", "/search"].includes(section))
    page = (
      <Catalog
        key={path}
        path={section}
        query={query}
        products={
          section === "/search"
            ? findProducts(new URLSearchParams(query).get("q") || "")
            : products
        }
        {...gridProps}
      />
    );
  else if (path === "/wishlist")
    page = (
      <>
        <div className="page-banner">
          <h1>Wishlist</h1>
        </div>
        <section className="container section">
          {favorites.length ? (
            <Grid
              items={products.filter((p) => favorites.includes(p.id))}
              mode="rent"
              {...gridProps}
            />
          ) : (
            <div className="empty">
              <Heart size={28} />
              <p>Your wishlist is empty.</p>
              <a className="button primary" href="#/collection">
                Explore the Collection
              </a>
            </div>
          )}
        </section>
      </>
    );
  else if (path === "/brands") page = <Brands />;
  else if (path === "/membership")
    page = (
      <Membership
        selected={plan}
        select={(name) => {
          setPlan(name);
          setNotice("Membership selection saved");
        }}
      />
    );
  else if (product)
    page = (
      <Product
        key={path}
        product={product}
        initialMode="rent"
        add={add}
        {...gridProps}
      />
    );
  else if (path === "/cart")
    page = (
      <Cart
        cart={rentalCart}
        setCart={next => setCart([...cart.filter(item => item.mode !== "rent"), ...next])}
        coupon={activeCoupon}
        setCoupon={setCoupon}
        firstRental={firstRental}
        account={account}
        placeOrder={placeOrder}
      />
    );
  else if (path === "/track" || path.startsWith("/track/"))
    page = (
      <Tracking
        key={path}
        orders={orders}
        initial={path.split("/")[2] || ""}
      />
    );
  else if (path === "/support" || path.startsWith("/support/"))
    page = <SupportCenter initialTab={path.split("/")[2]} />;
  else if (path === "/policy" || path.startsWith("/policy/")) {
    const legacyTab = { process: "how-to-rent", steam: "truesteam", faq: "faq" }[path.split("/")[2]];
    page = <SupportCenter initialTab={legacyTab} />;
  }
  else if (
    path.startsWith("/success/") &&
    orders.some((o) => o.code === path.split("/")[2])
  )
    page = (
      <div className="container success">
        <Check size={48} />
        <h1>Order confirmed</h1>
        <p>
          Order number <b>#{path.split("/")[2]}</b>
        </p>
        <p>Your order has been received.</p>
        <a className="button primary" href={"#/track/" + path.split("/")[2]}>
          Track Order
        </a>
      </div>
    );
  else
    page = (
      <div className="container success">
        <h1>Page not found</h1>
        <a className="button primary" href="#/">
          Back to Home
        </a>
      </div>
    );
  return (
    <>
      <div className="topbar">
        <div className="container top-inner">
          <div className="top-contact">
            <a href="tel:0798969040">
              <Phone /> Hotline: 079 896 9040
            </a>
            <a href="mailto:rental@velora.vn">
              <Mail /> Email: rental@velora.vn
            </a>
          </div>
          <div>
            <a href="#/track">
              <Package /> Track Order
            </a>
            <button onClick={() => setModal("account")}>
              <UserRound /> {account?.name || "Sign In / Sign Up"}
            </button>
          </div>
        </div>
      </div>
      <header>
        <div className="container header-inner">
          <button
            className="menu icon-button"
            aria-label="Open menu"
            aria-expanded={mobile}
            onClick={() => setMobile(!mobile)}
          >
            <Menu />
          </button>
          <a className="logo" href="#/">
            VELORA<span>C L O S E T</span>
          </a>
          <Navigation path={path} mobile={mobile} />
          <div className="head-actions">
            <form
              className="search"
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                setSearchOpen(false);
                go("/search?" + new URLSearchParams({ q: search.trim() }));
              }}
            >
              <button aria-label="Search products">
                <Search size={17} />
              </button>
              <input
                aria-label="Search products"
                placeholder="Search the collection..."
                value={search}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setSearchOpen(true);
                }}
                onBlur={(e) => {
                  if (!e.currentTarget.form.contains(e.relatedTarget))
                    setSearchOpen(false);
                }}
              />
              {searchOpen && search.trim() && (
                <div className="search-results">
                  {results.length ? (
                    results.slice(0, 5).map((p) => (
                      <a href={"#/product/" + p.id} key={p.id}>
                        <img src={photo(p.image)} alt="" onError={recoverImage} />
                        <span>
                          {p.name}
                          {p.subtitle && p.subtitle !== p.name && <small>{p.subtitle}</small>}
                        </span>
                      </a>
                    ))
                  ) : (
                    <p>No matching designs found.</p>
                  )}
                </div>
              )}
            </form>
            <a
              className="icon-button wishlist-link"
              aria-label={"Wishlist, " + favorites.length + " items"}
              href="#/wishlist"
            >
              <Heart size={21} />
            </a>
            <a
              className="bag icon-button"
              aria-label={
                "Shopping bag, " + rentalCart.reduce((n, i) => n + i.qty, 0) + " items"
              }
              href="#/cart"
            >
              <ShoppingBag size={22} />
              <span>{rentalCart.reduce((n, i) => n + i.qty, 0)}</span>
            </a>
          </div>
        </div>
      </header>
      <main>{page}</main>
      <Footer />
      <AIStylist />
      {notice && (
        <div role="status" className="toast">
          <Check size={18} />
          {notice}
        </div>
      )}
      {modal === "account" && (
        <Modal
          title={account ? "Account" : "Welcome to Velora"}
          close={() => setModal(null)}
        >
          <Account
            account={account}
            save={(next) => {
              setAccount(next);
              setModal(null);
            }}
          />
        </Modal>
      )}
      {modal?.product && (
        <Modal title={modal.product.name} close={() => setModal(null)}>
          {modal.product.subtitle && modal.product.subtitle !== modal.product.name && <p className="muted">{modal.product.subtitle}</p>}
          <Options product={modal.product} initialMode={modal.mode} add={add} />
        </Modal>
      )}
    </>
  );
}

function normalize(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replaceAll("đ", "d");
}

function RentalPrices({ product }) {
  return <div className="prices rental-prices"><span>Retail: {money(product.sale)}</span><b>Rent: {money(product.rent * 3)} / 3 days</b><span className="membership-price">0 VND rental with Membership</span></div>;
}

function Grid({ items, quick, favorites, toggleFavorite }) {
  return (
    <div className="product-grid">
      {items.map((p) => (
        <article className="product-card" key={p.id}>
          <div className="card-media">
            <a className="product-image" href={`#/product/${p.id}/rent`}>
              <img src={photo(p.image)} alt={p.subtitle} loading="lazy" onError={recoverImage} />
              <img
                className="alternate"
                src={photo(p.images[1] || p.image)}
                alt=""
                loading="lazy"
                onError={recoverImage}
              />
            </a>
            <FavoriteButton
              product={p}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          </div>
          <div className="card-info">
            <small>{p.brand}</small>
            <h3>
              <a href={`#/product/${p.id}/rent`}>{p.name}</a>
            </h3>
            <RentalPrices product={p} />
            <div className="size-list">
              {p.sizes.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            <div className="card-actions">
              <a
                className="button secondary"
                href={`#/product/${p.id}/rent`}
              >
                View Details
              </a>
              <button
                className="button primary"
                onClick={() => quick(p, "rent")}
                aria-label={"Quick add to bag " + p.name}
                title="Quick add to bag"
              >
                <ShoppingBag size={17} />
                <Plus size={13} />
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

const filterOptions = [
  ["category", "Category", categories],
  ["occasion", "Shop by Occasion", occasions],
  ["style", "Shop by Style", styles],
  ["size", "Size", sizes],
  ["color", "Color", ["Black", "White", "Be", "Champagne", "Pink"]],
  ["brand", "Brand", brands],
];
const priceRanges = [
  ["0-350000", "Under 350,000 ₫"],
  ["350000-450000", "350.000 – 449.999 ₫"],
  ["450000-550000", "450.000 – 549.999 ₫"],
  ["550000-Infinity", "550,000 ₫ and above"],
];

function CustomDropdown({
  label,
  value,
  options,
  onChange,
  placeholder = "All",
  allowClear = true,
}) {
  const [open, setOpen] = useState(false);
  const root = React.useRef(null);
  const selected = options.find((option) => option.value === value);

  React.useEffect(() => {
    if (!open) return undefined;
    const close = (event) => {
      if (event.type === "keydown" && event.key === "Escape") setOpen(false);
      if (event.type === "pointerdown" && !root.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
    };
  }, [open]);

  return (
    <div className={"custom-dropdown " + (open ? "is-open" : "")} ref={root}>
      <span className="custom-dropdown-label">{label}</span>
      <button
        type="button"
        className="custom-dropdown-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span>{selected?.label || placeholder}</span>
        <ChevronDown size={17} />
      </button>
      {open && (
        <div className="custom-dropdown-menu" role="listbox" aria-label={label}>
          {[
            ...(allowClear ? [{ value: "", label: placeholder }] : []),
            ...options,
          ].map((option) => (
            <button
              type="button"
              role="option"
              aria-selected={option.value === value}
              key={option.value || "all"}
              onClick={() => {
                onChange(option.value);
                setOpen(false);
              }}
            >
              <span>{option.label}</span>
              {option.value === value && <Check size={16} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Catalog({ path, query, products, ...gridProps }) {
  const params = new URLSearchParams(query);
  const [filters, setFilters] = useState(() => Object.fromEntries(params));
  const [sort, setSort] = useState("popular");
  const [filterOpen, setFilterOpen] = useState(false);
  const suggestedStyles = occasionStyles[occasionAliases[filters.occasion] || filters.occasion];
  const [min, max] = filters.range
    ? filters.range.split("-").map(Number)
    : [0, Infinity];
  const change = (key, value) => setFilters((current) => {
    const next = { ...current, [key]: value };
    const suggestions = occasionStyles[occasionAliases[value] || value];
    if (key === "occasion" && next.style && suggestions && !suggestions.some(([style]) => style === next.style)) next.style = "";
    return next;
  });
  const filtered = products
    .filter(
      (p) =>
        (!filters.category || p.category === filters.category || p.group === filters.category) &&
        (!filters.occasion || p.occasions.includes(filters.occasion)) &&
        (!filters.style || p.styles.includes(filters.style)) &&
        (!filters.size || p.sizes.includes(filters.size)) &&
        (!filters.color || p.color === filters.color) &&
        (!filters.brand || p.brand === filters.brand) &&
        (!filters.range || (p.rent != null && p.rent * 3 >= min && p.rent * 3 < max)),
    )
    .sort((a, b) =>
      sort === "price"
        ? (a.rent ?? Infinity) - (b.rent ?? Infinity)
        : sort === "new"
          ? b.id - a.id
          : b.popularity - a.popularity,
    );
  React.useEffect(() => {
    if (!filterOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setFilterOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [filterOpen]);
  const title = {
    "/rent": "Rent",
    "/buy": "Rent",
    "/collection": "Collection",
    "/search": "Search Results",
  }[path];
  return (
    <>
      <div className="page-banner">
        <p className="eyebrow">THE VELORA CLOSET</p>
        <h1>{title}</h1>
      </div>
      <section className="container section catalog-layout">
        <button
          type="button"
          className="filter-drawer-toggle button secondary"
          aria-controls="catalog-filters"
          aria-expanded={filterOpen}
          onClick={() => setFilterOpen(true)}
        >
          <SlidersHorizontal size={17} /> Filters
        </button>
        {filterOpen && (
          <button
            type="button"
            className="filter-drawer-backdrop"
            aria-label="Close filters"
            onClick={() => setFilterOpen(false)}
          />
        )}
        <aside
          id="catalog-filters"
          className={"catalog-filters " + (filterOpen ? "is-open" : "")}
          aria-label="Product filters"
        >
          <div className="filter-heading">
            <h2>
              <SlidersHorizontal size={18} /> Filters
            </h2>
            <button
              type="button"
              className="filter-close icon-button"
              aria-label="Close filters"
              onClick={() => setFilterOpen(false)}
            >
              <X size={19} />
            </button>
          </div>
          {filterOptions.map(([key, label, options]) => (
            <React.Fragment key={key}>
            <CustomDropdown
              label={label}
              value={filters[key] || ""}
              options={(key === "style" && suggestedStyles ? suggestedStyles : options.map(option => [option, ""])).map(([option, description]) => ({
                value: option,
                label: description ? `${option} (${description})` : option,
              }))}
              onChange={(value) => change(key, value)}
            />
            {key === "style" && suggestedStyles && <p className="muted">Suggested styles: {suggestedStyles.map(([style, description]) => description ? `${style} (${description})` : style).join(" · ")}</p>}
            </React.Fragment>
          ))}
          <CustomDropdown
            label="3-day rental price"
            value={filters.range || ""}
            options={priceRanges.map(([value, label]) => ({ value, label }))}
            onChange={(value) => change("range", value)}
          />
          <div className="filter-actions">
            <button type="button" className="button secondary" onClick={() => setFilters({})}>
              Clear filters
            </button>
            <button type="button" className="button primary filter-apply" onClick={() => setFilterOpen(false)}>
              View {filtered.length} designs
            </button>
          </div>
        </aside>
        <div>
          <div className="catalog-toolbar">
            <p aria-live="polite">{filtered.length} designs</p>
            <CustomDropdown
              label="Sort by"
              value={sort}
              options={[
                { value: "popular", label: "Most Popular" },
                { value: "price", label: "Rental Price: Low to High" },
                { value: "new", label: "Newest" },
              ]}
              onChange={setSort}
              placeholder="Sort by"
              allowClear={false}
            />
          </div>
          {filtered.length ? (
            <Grid items={filtered} {...gridProps} />
          ) : (
            <p className="empty">No designs match your filters.</p>
          )}
        </div>
      </section>
    </>
  );
}

const views = ["Full length", "Fabric detail", "Design detail", "Full view"];
function Product({ product, initialMode, add, favorites, toggleFavorite }) {
  const [active, setActive] = useState(0);
  const [guide, setGuide] = useState(false);
  return (
    <section className="container section">
      <div className="breadcrumb">
        <a href="#/">Home</a>
        <ChevronRight size={14} />
        <a href="#/collection">Collection</a>
        <ChevronRight size={14} />
        {product.name}
      </div>
      <div className="detail-grid">
        <div>
          <div className={"detail-frame view-" + active}>
            <img
              className="detail-img"
              src={photo(product.images[active] || product.image)}
              alt={product.subtitle + " · " + views[active]}
              onError={recoverImage}
            />
            <FavoriteButton
              product={product}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          </div>
          <div className="thumbs">
            {views.map((label, i) => (
              <button
                key={label}
                aria-pressed={i === active}
                onClick={() => setActive(i)}
              >
                <span className={"thumb-image view-" + i}>
                  <img src={photo(product.images[i] || product.image)} alt="" onError={recoverImage} />
                </span>
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="detail-info">
          <p className="eyebrow">{product.brand}</p>
          <h1>{product.name}</h1>
          <p className="rating">
            <Star size={18} fill="currentColor" /> 4,9/5 · Sample reviews
          </p>
          <RentalPrices product={product} />
          <p>{product.description}</p>
          <p>Material (illustrative): {product.material}.</p>
          <p className="muted">
            Size M reference · Bust 88, waist 70, hips 94 cm
          </p>
          <Options
            product={product}
            initialMode={initialMode}
            add={add}
            openGuide={() => setGuide(true)}
          />
        </div>
      </div>
      {guide && (
        <Modal
          title="Size Guide & Measurements"
          close={() => setGuide(false)}
        >
          <p>Reference body measurements (cm)</p>
          <table>
            <thead>
              <tr>
                {["Size", "Bust", "Waist", "Hips"].map((x) => (
                  <th key={x}>{x}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sizes.map((s, i) => (
                <tr key={s}>
                  <th>{s}</th>
                  <td>{80 + i * 4}</td>
                  <td>{62 + i * 4}</td>
                  <td>{86 + i * 4}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Modal>
      )}
    </section>
  );
}

function DatePicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [year, month] = value.split("-").map(Number);
  const [visibleMonth, setVisibleMonth] = useState(() => new Date(year, month - 1, 1));
  const root = React.useRef(null);
  const trigger = React.useRef(null);
  const titleId = React.useId();
  const minimum = today();
  const firstDay = (visibleMonth.getDay() + 6) % 7;
  const daysInMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 0).getDate();
  const currentMonth = minimum.slice(0, 7);
  const displayedMonth = `${visibleMonth.getFullYear()}-${String(visibleMonth.getMonth() + 1).padStart(2, "0")}`;
  const moveMonth = (offset) => setVisibleMonth(current => new Date(current.getFullYear(), current.getMonth() + offset, 1));

  React.useEffect(() => {
    if (!open) return undefined;
    const close = event => {
      if (event.type === "keydown" && event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        trigger.current?.focus();
      } else if (event.type === "pointerdown" && !root.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div className="date-picker" ref={root}>
      <button ref={trigger} type="button" className="date-picker-trigger" aria-label={`Delivery date: ${value.split("-").reverse().join("/")}`} aria-haspopup="dialog" aria-expanded={open} onClick={() => { if (!open) setVisibleMonth(new Date(year, month - 1, 1)); setOpen(current => !current); }}>
        <span>{value.split("-").reverse().join("/")}</span><CalendarDays size={18} aria-hidden="true" />
      </button>
      {open && <div className="date-picker-calendar" role="dialog" aria-labelledby={titleId}>
        <div className="date-picker-heading">
          <button type="button" aria-label="Previous month" disabled={displayedMonth <= currentMonth} onClick={() => moveMonth(-1)}><ChevronLeft size={18} /></button>
          <strong id={titleId} aria-live="polite">{visibleMonth.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</strong>
          <button type="button" aria-label="Next month" onClick={() => moveMonth(1)}><ChevronRight size={18} /></button>
        </div>
        <div className="date-picker-grid" aria-label="Days of the week">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(day => <span key={day}>{day}</span>)}
          {Array.from({ length: firstDay }, (_, index) => <span key={`empty-${index}`} aria-hidden="true" />)}
          {Array.from({ length: daysInMonth }, (_, index) => {
            const day = index + 1;
            const date = `${displayedMonth}-${String(day).padStart(2, "0")}`;
            const label = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), day).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
            return <button type="button" key={date} aria-label={label} aria-pressed={date === value} disabled={date < minimum} onClick={() => { onChange(date); setOpen(false); trigger.current?.focus(); }}>{day}</button>;
          })}
        </div>
      </div>}
    </div>
  );
}

function Options({ product, initialMode, add, openGuide }) {
  const mode = "rent";
  const [size, setSize] = useState("");
  const [days, setDays] = useState(3);
  const [date, setDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return [tomorrow.getFullYear(), String(tomorrow.getMonth() + 1).padStart(2, "0"), String(tomorrow.getDate()).padStart(2, "0")].join("-");
  });
  const [error, setError] = useState("");
  const price = product.rent == null ? null : product.rent * days;
  const deposit = product.deposit;
  return (
    <form
      className="options"
      onSubmit={(e) => {
        e.preventDefault();
        if (!size) {
          setError("Please select a size.");
          return;
        }
        if (!date || date < today()) {
          setError("Please select a delivery date that is today or later.");
          return;
        }
        add(
          {
            product,
            mode,
            size,
            days,
            date,
          },
          e.nativeEvent.submitter?.value === "checkout",
        );
      }}
    >
      <fieldset>
        <legend>Select size</legend>
        {openGuide && (
          <button
            type="button"
            className="text-link size-guide"
            onClick={openGuide}
          >
            Size Guide & Measurements
          </button>
        )}
        <div className="choices">
          {product.sizes.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={size === s}
              onClick={() => {
                setSize(s);
                setError("");
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </fieldset>
      {(
        <>
          <div className="fields">
            <div className="delivery-field">
              <span>Delivery date</span>
              <DatePicker value={date} onChange={next => { setDate(next); setError(""); }} />
            </div>
            <label>
              Rental period
              <select
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
              >
                {[3, 5, 7].map((n) => (
                  <option key={n} value={n}>
                    {n} days
                  </option>
                ))}
              </select>
            </label>
          </div>
          {date && (
            <p>
              Estimated return date <b>{returnDate(date, days)}</b>
            </p>
          )}
        </>
      )}
      <div className="calculation">
        <div>
          <span>Rental fee · {days} days</span>
          <b>{money(price)}</b>
        </div>
        {(
          <>
            <div>
              <span>Security deposit · 50% of retail</span>
              <b>{money(deposit)}</b>
            </div>
            <small>100% refundable when returned on time and in original condition.</small>
          </>
        )}
        <div className="calculation-total">
          <span>Total</span>
          <b>{money(price + deposit)}</b>
        </div>
      </div>
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
      <div className="actions">
        <button className="button secondary" value="cart">
          Add to Bag
        </button>
        <button className="button primary" value="checkout">
          Rent Now
        </button>
      </div>
    </form>
  );
}

function Cart({
  cart,
  setCart,
  coupon,
  setCoupon,
  firstRental,
  account,
  placeOrder,
}) {
  const [code, setCode] = useState(
    typeof coupon === "string" ? coupon : coupon ? "GIAM50" : "",
  );
  const [message, setMessage] = useState("");
  const [payment, setPayment] = useState(payments[2]);
  const submitting = React.useRef(false);
  const summary = totals(cart, coupon);
  const rentalPieces = cart
    .filter((item) => item.mode === "rent")
    .reduce((count, item) => count + item.qty, 0);
  const waterSaved = rentalPieces * 2700;
  const carbonSaved = rentalPieces * 15;
  const groups = Object.entries(labels)
    .map(([mode, label]) => [
      mode,
      label,
      cart.filter((item) => item.mode === mode),
    ])
    .filter(([, , items]) => items.length);
  const quantity = (key, delta) =>
    setCart(
      cart.map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i)),
    );
  return (
    <>
      <div className="page-banner">
        <h1>Bag & Checkout</h1>
      </div>
      <section className="container section">
        {cart.length === 0 ? (
          <div className="empty">
            <ShoppingBag size={32} />
            <p>Your bag is empty.</p>
            <a className="button primary" href="#/collection">
              Explore the Collection
            </a>
          </div>
        ) : (
          <div className="checkout-grid">
            <div>
              <h2>Selected items</h2>
              {groups.map(([mode, label, items]) => (
                <section className="cart-group" key={mode}>
                  <h3>
                    {label}{" "}
                    <span>({items.reduce((n, item) => n + item.qty, 0)})</span>
                  </h3>
                  {items.map((i) => (
                    <article className="cart-item" key={i.key}>
                      <a href={`#/product/${i.product.id}/${i.mode}`}>
                        <img
                          src={photo(i.product.image)}
                          alt={i.product.subtitle}
                          onError={recoverImage}
                        />
                      </a>
                      <div>
                        <h3>{i.product.name}</h3>
                        <p>
                          {labels[i.mode]} · Size {i.size}
                        </p>
                        {i.mode === "rent" ? (
                          <>
                            <p>
                              {formatDate(i.date)} –{" "}
                              {returnDate(i.date, i.days)} · {i.days} days
                            </p>
                            <p>
                              Rental fee {money(itemPrice(i) * i.qty)}{" "}
                              · Deposit {money(i.product.deposit * i.qty)}
                            </p>
                            {i.note && <p>Alteration notes · {i.note}</p>}
                          </>
                        ) : (
                          <p>{money(itemPrice(i) * i.qty)}</p>
                        )}
                        <div className="quantity">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            disabled={i.qty <= 1}
                            onClick={() => quantity(i.key, -1)}
                          >
                            <Minus size={15} />
                          </button>
                          <span>{i.qty}</span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => quantity(i.key, 1)}
                          >
                            <Plus size={15} />
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        aria-label={"Remove " + i.product.name}
                        className="icon-button"
                        onClick={() =>
                          setCart(cart.filter((item) => item.key !== i.key))
                        }
                      >
                        <Trash2 size={17} />
                      </button>
                    </article>
                  ))}
                </section>
              ))}
              <form
                className="coupon"
                onSubmit={(e) => {
                  e.preventDefault();
                  const entered = code.trim().toUpperCase();
                  const hasRental = cart.some((item) => item.mode === "rent");
                  const valid =
                    entered === "GIAM50" ||
                    (entered === "KOL50" && hasRental && firstRental);
                  setCoupon(valid ? entered : false);
                  if (entered === "KOL50") {
                    setMessage(
                      !firstRental
                        ? "KOL50 is available for your first rental order."
                        : hasRental
                          ? "50% rental discount applied."
                          : "KOL50 applies to rental items.",
                    );
                  } else {
                    setMessage(
                      valid
                        ? "50% discount applied to rental and purchase items."
                        : entered
                          ? "Invalid promo code."
                          : "Promo code removed.",
                    );
                  }
                }}
              >
                <label>
                  Promo code
                  <input
                    value={code}
                    placeholder="KOL50"
                    onChange={(e) => setCode(e.target.value)}
                  />
                </label>
                <button className="button secondary">Apply</button>
              </form>
              {message && <p role="status">{message}</p>}
              {rentalPieces > 0 && (
                <aside className="green-impact" aria-label="Sustainable fashion impact">
                  <Leaf size={24} />
                  <div>
                    <p className="eyebrow">SUSTAINABLE FASHION</p>
                    <h3>You are extending the life of {rentalPieces} designs.</h3>
                    <p>
                      Estimated savings: <b>{new Intl.NumberFormat("vi-VN").format(waterSaved)} liters of water</b> and <b>{carbonSaved} kg CO₂e</b> by renting instead of buying new.
                    </p>
                  </div>
                </aside>
              )}
            </div>
            <form
              className="checkout-form"
              onSubmit={(e) => {
                e.preventDefault();
                if (submitting.current) return;
                submitting.current = true;
                placeOrder(
                  Object.fromEntries(new FormData(e.currentTarget)),
                  payment,
                );
              }}
            >
              <h2>Delivery Details</h2>
              <label>
                Full name
                <input
                  name="name"
                  autoComplete="name"
                  required
                  defaultValue={account?.name}
                />
              </label>
              <label>
                Phone number
                <input
                  name="phone"
                  autoComplete="tel"
                  type="tel"
                  pattern="[+0-9 .]{8,18}"
                  required
                />
              </label>
              <label>
                Delivery address
                <input name="address" autoComplete="street-address" required />
              </label>
              <label>
                Measurement notes
                <textarea
                  name="note"
                  rows="3"
                  placeholder="e.g. bust 88, waist 70, hips 94 cm"
                />
              </label>
              <fieldset>
                <legend>Payment Method</legend>
                {payments.map((p) => (
                  <label className="radio" key={p}>
                    <input
                      type="radio"
                      checked={payment === p}
                      onChange={() => setPayment(p)}
                    />
                    {p}
                  </label>
                ))}
              </fieldset>
              <div className="calculation">
                {[
                  ["Subtotal", summary.subtotal],
                  ["Refundable deposit", summary.deposit],
                  ["Discount", -summary.discount],
                  ["Total", summary.total],
                ].map(([label, n]) => (
                  <div key={label}>
                    <span>{label}</span>
                    <b>{money(n)}</b>
                  </div>
                ))}
              </div>
              <button className="button primary w-full">
                Place Order
              </button>
            </form>
          </div>
        )}
      </section>
    </>
  );
}

function Tracking({ orders, initial }) {
  const [input, setInput] = useState(initial);
  const [query, setQuery] = useState(initial);
  const found = query ? orders.filter((o) => o.code === query) : orders;
  return (
    <>
      <div className="page-banner">
        <h1>Track Order</h1>
      </div>
      <section className="container section">
        <form
          className="tracking-search"
          onSubmit={(e) => {
            e.preventDefault();
            setQuery(input.trim().replace(/^#/, "").toUpperCase());
          }}
        >
          <label>
            Order number
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="#RTZ..."
            />
          </label>
          <button className="button primary">Find Order</button>
        </form>
        {!found.length && (
          <p className="empty">
            {query
              ? "Order not found."
              : "You have no orders yet."}
          </p>
        )}
        {found.map((o) => {
          const rental = o.items.some((i) => i.mode === "rent");
          const steps = [
            "Confirmed",
            rental ? "TrueSteam cleaning" : "Preparing",
            "Out for delivery",
            ...(rental
              ? ["Rental in progress", "Returned & deposit refunded"]
              : ["Completed"]),
          ];
          const stage = Math.min(o.stage ?? 0, steps.length - 1);
          return (
            <article key={o.code} className="order">
              <div className="order-head">
                <div>
                  <h2>#{o.code}</h2>
                  <p>
                    {new Date(o.date).toLocaleString("vi-VN")} · {o.payment}
                  </p>
                </div>
                <b>{money(o.total)}</b>
              </div>
              <ol className="progress">
                {steps.map((s, i) => (
                  <li
                    key={s}
                    className={i <= stage ? "reached" : ""}
                    aria-current={i === stage ? "step" : undefined}
                  >
                    <span>{i <= stage ? <Check size={17} /> : i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
              <p className="muted">
                {o.items
                  .map(
                    (i) =>
                      `${i.product.name} (${i.mode === "rent" ? "rent" : "buy"}, ${i.size}) × ${i.qty}`,
                  )
                  .join(" · ")}
              </p>
            </article>
          );
        })}
      </section>
    </>
  );
}

function Modal({ title, close, children }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    ref.current.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="modal-content">
        <div className="modal-head">
          <h2>{title}</h2>
          <button className="icon-button" aria-label="Close" onClick={close}>
            <X size={22} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

function Account({ account, save }) {
  const [register, setRegister] = useState(false);
  if (account)
    return (
      <>
        <p>
          {account.name} · {account.email}
        </p>
        <button className="button secondary" onClick={() => save(null)}>
          Sign Out
        </button>
      </>
    );
  return (
    <>
      <div className="tabs">
        <button
          className={!register ? "selected" : ""}
          onClick={() => setRegister(false)}
        >
          Sign In
        </button>
        <button
          className={register ? "selected" : ""}
          onClick={() => setRegister(true)}
        >
          Sign Up
        </button>
      </div>
      <form
        className="checkout-form account-form"
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          const email = data.get("email");
          save({
            email,
            name: data.get("name")?.trim() || email.split("@")[0],
          });
        }}
      >
        {register && (
          <label>
            Full name
            <input required name="name" autoComplete="name" />
          </label>
        )}
        <label>
          Email
          <input type="email" required name="email" autoComplete="email" />
        </label>
        <p className="muted">Sign in to save your details and check out faster.</p>
        <button className="button primary">
          {register ? "Sign Up" : "Sign In"}
        </button>
      </form>
    </>
  );
}

function Footer() {
  const footerColumns = [
    {
      title: "Customer Care",
      links: [
        ["How to Rent", "how-to-rent"],
        ["Frequently Asked Questions", "faq"],
        ["Returns & Exchanges", "returns"],
      ],
    },
    {
      title: "Service Policies",
      links: [
        ["Circular Fashion", "circular"],
        ["Terms of Use", "terms"],
        ["Payment Methods", "payments"],
      ],
    },
    {
      title: "About Velora",
      links: [
        ["About Us", "about"],
        ["KOL Community", "kol-community"],
        ["TrueSteam Sanitization", "truesteam"],
      ],
    },
    {
      title: "Information",
      links: [
        ["Privacy Policy", "privacy"],
        ["Careers", "careers"],
        ["Contact Us", "contact"],
      ],
    },
  ];
  return (
    <footer>
      <div className="container footer-grid">
        {footerColumns.map((column) => (
          <div key={column.title}>
            <h3>{column.title}</h3>
            {column.links.map(([label, tab]) => (
              <a href={supportHref(tab)} key={tab}>{label}</a>
            ))}
          </div>
        ))}
      </div>
      <div className="container footer-bottom">
        <div>
          <a className="logo" href="#/">VELORA<span>C L O S E T</span></a>
          <p>Dinh Bo Linh Street, Ward 26, Binh Thanh District, Ho Chi Minh City</p>
        </div>
        <div>
          <div className="social">
            <a aria-label="Instagram" href="https://www.instagram.com/"><Instagram size={19} /></a>
            <a aria-label="Facebook" href="https://www.facebook.com/"><Facebook size={19} /></a>
          </div>
          <p><CreditCard size={17} /> Visa · Mastercard · MoMo · VNPay</p>
          <p><Truck size={17} /> GHN · GHTK · Ahamove</p>
        </div>
      </div>
      <div className="container copyright">
        © 2026 VELORA CLOSET. All rights reserved.
      </div>
    </footer>
  );
}

createRoot(document.getElementById("root")).render(<App />);
