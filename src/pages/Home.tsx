import React, { useRef, useState, useEffect, useContext } from "react";
import { useHistory } from "react-router-dom";

import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  useIonViewDidEnter,
  createAnimation,
  IonRefresher,
  IonRefresherContent,
  IonIcon,
  IonButton,
} from "@ionic/react";

import { moon, sunny } from "ionicons/icons";

import "./Home.css";

import BottomBar from "../components/BottomBar";
import HeroSlider from "../components/HeroSlider";
import SearchBar from "../components/SearchBar";
import Categories from "../components/Categories";
import ProductList from "../components/ProductList";
import ToastMessage from "../components/ToastMessage";

import { CartContext } from "../context/CartContext";
import FilterSheet, { FilterOptions } from "../components/FilterSheet";

const Home: React.FC = () => {
  const history = useHistory();

  /* ------------------ DARK MODE ------------------ */
  const [isDark, setIsDark] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    document.body.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const toggleTheme = () => {
    const iconEl = document.querySelector(".theme-icon");
    iconEl?.classList.add("theme-icon-changing");

    setTimeout(() => {
      setIsDark((prev) => !prev);
      iconEl?.classList.remove("theme-icon-changing");
    }, 200);
  };

  /* ------------------ PRODUCT DATA ------------------ */

  const baseProducts = [
    {
      id: 1,
      name: "Premium Leather Shoes",
      price: 3499,
      image:
        "https://images.unsplash.com/photo-1638609348722-aa2a3a67db26?w=500&auto=format&fit=crop&q=60",
      rating: 4.5,
    },
    {
      id: 2,
      name: "Stylish Sunglasses",
      price: 799,
      image:
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&auto=format&fit=crop&q=60",
      rating: 4.2,
    },
    {
      id: 3,
      name: "Modern Backpack",
      price: 1299,
      image:
        "https://plus.unsplash.com/premium_photo-1722993519879-aadaa597ba3f?w=500&auto=format&fit=crop&q=60",
      rating: 4.1,
    },
    {
      id: 4,
      name: "Luxury Watch",
      price: 5999,
      image:
        "https://images.unsplash.com/photo-1640437830882-3b3536cc8324?w=500&auto=format&fit=crop&q=60",
      rating: 4.7,
    },
  ];

  const [loading, setLoading] = useState(true);
  const [showFilter, setShowFilter] = useState(false);

const [filters, setFilters] = useState<FilterOptions>({
  minPrice: 0,
  maxPrice: 10000,
  categories: [],
  rating: 0,
  sort: "relevance",
});

  const [products] = useState<any[]>(baseProducts);
  const [query, setQuery] = useState("");
  const [showToast, setShowToast] = useState(false);

  /* ------------------ SEARCH FILTER ------------------ */
  const filtered = products
    .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
    .filter((p) => p.price >= filters.minPrice && p.price <= filters.maxPrice)
    .filter(
      (p) =>
        filters.categories.length === 0 ||
        filters.categories.some((c) =>
          p.name.toLowerCase().includes(c.toLowerCase())
        )
    )
    .filter((p) => p.rating >= filters.rating)
    .sort((a, b) => {
      if (filters.sort === "low-high") return a.price - b.price;
      if (filters.sort === "high-low") return b.price - a.price;
      return 0;
    });

  // initial loader for skeletons
  useEffect(() => {
    setTimeout(() => setLoading(false), 1200);
  }, []);

  // Animate titles and cards with Ionic Animation API
  const runEnterAnimations = () => {
    const titles = Array.from(
      document.querySelectorAll(".section-title")
    ) as HTMLElement[];
    titles.forEach((title, idx) => {
      createAnimation()
        .addElement(title)
        .duration(300)
        .delay(80 * idx)
        .easing("ease-out")
        .fromTo("opacity", "0", "1")
        .fromTo("transform", "translateY(8px)", "translateY(0)")
        .play();
    });

    const cards = Array.from(
      document.querySelectorAll(".product-card")
    ) as HTMLElement[];
    cards.forEach((card, idx) => {
      createAnimation()
        .addElement(card)
        .duration(280)
        .delay(40 * idx)
        .easing("cubic-bezier(0.25, 0.5, 0.5, 1)")
        .fromTo("opacity", "0", "1")
        .fromTo("transform", "translateY(12px)", "translateY(0)")
        .play();
    });
  };

  useIonViewDidEnter(() => {
    runEnterAnimations();
  });

  useEffect(() => {
    if (!loading && !document.body.hasAttribute("skip-animations")) {
      setTimeout(runEnterAnimations, 0);
    }
  }, [loading, filtered.length]);

  /* ------------------ INFINITE SCROLL ------------------ */

  const [hasMore, setHasMore] = useState(true);

  const loadMore = (ev: any) => {
    setTimeout(() => {
      setHasMore(false);

      try {
        ev.target.complete();
        ev.target.disabled = true;
      } catch (e) {}
    }, 300);
  };

  /* ------------------ PULL TO REFRESH ------------------ */
  const handleRefresh = (ev: CustomEvent) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setHasMore(true);
      // complete refresher
      (ev.target as HTMLIonRefresherElement).complete();
    }, 800);
  };

  /* ------------------ CART + FLY ANIMATION ------------------ */

  const bottomBarRef = useRef<any>(null);
  const cartCtx = useContext(CartContext);
  const addToCart = cartCtx?.addToCart ?? (() => {});

  const showPlusOne = (event: any) => {
    const el = document.createElement("div");
    el.className = "plus-one";
    el.textContent = "+1";
    document.body.appendChild(el);

    const rect = event.target.getBoundingClientRect();
    el.style.left = rect.left + rect.width / 2 + "px";
    el.style.top = rect.top - 10 + "px";

    requestAnimationFrame(() => {
      el.style.transform = "translateY(-25px)";
      el.style.opacity = "0";
    });

    setTimeout(() => el.remove(), 600);
  };

  const flyToCart = (event: any, imgUrl: string) => {
    event.stopPropagation();

    const cartIcon = bottomBarRef.current?.getCartIcon?.();
    if (!cartIcon) return;

    const img = document.createElement("img");
    img.src = imgUrl;
    img.className = "flying-img";
    document.body.appendChild(img);

    const rect = event.target.getBoundingClientRect();
    img.style.left = rect.left + "px";
    img.style.top = rect.top + "px";

    const cartRect = cartIcon.getBoundingClientRect();

    requestAnimationFrame(() => {
      img.style.transform = `translate(${cartRect.left - rect.left}px, ${
        cartRect.top - rect.top
      }px) scale(0.2)`;
      img.style.opacity = "0.3";
    });

    setTimeout(() => {
      img.remove();
      cartIcon.classList.add("cart-bounce");
      setTimeout(() => cartIcon.classList.remove("cart-bounce"), 400);
    }, 700);
  };

  const handleAdd = (event: any, product: any) => {
    showPlusOne(event);
    flyToCart(event, product.image);
    addToCart(product);
    setShowToast(true);
  };

  /* ------------------ SLIDER DATA ------------------ */

  const slides = [
    {
      img: "https://plus.unsplash.com/premium_vector-1682301345940-2405c39e5f70?w=500&auto=format&fit=crop&q=60",
      title: "Discover Your Style",
      subtitle: "Premium Collections. Great Prices.",
    },
    {
      img: "https://plus.unsplash.com/premium_vector-1727184847317-c257d301d43c?w=352&dpr=1&h=367&auto=format&fit=crop&q=60",
      title: "Step Into Luxury",
      subtitle: "Shoes, Watches & More.",
    },
    {
      img: "https://plus.unsplash.com/premium_vector-1736181720935-ca8dc06648ee?w=500&auto=format&fit=crop&q=60",
      title: "Gear Up For Adventure",
      subtitle: "Trendy Bags & Accessories.",
    },
  ];

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle className="logo">ShopX</IonTitle>

          {/* Dark Mode Toggle */}
          <IonIcon
            slot="end"
            icon={isDark ? sunny : moon}
            onClick={toggleTheme}
            className="theme-icon"
          />
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen scrollY={!showFilter}>
        {/* PULL TO REFRESH */}
        <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
          <IonRefresherContent />
        </IonRefresher>
        {/* HERO SLIDER */}
        <HeroSlider slides={slides} />

        {/* SEARCH */}
        <SearchBar query={query} setQuery={setQuery} />

        <div className="filter-btn-wrap">
          <IonButton
            fill="outline"
            shape="round"
            size="small"
            onClick={() => setShowFilter(true)}
          >
            Filters
          </IonButton>
        </div>

        <FilterSheet
          isOpen={showFilter}
          onClose={() => setShowFilter(false)}
          activeFilters={filters}
          onApply={(f) => setFilters(f)}
        />

        {/* CATEGORIES */}
        <Categories />

        {/* PRODUCT LIST */}
        <ProductList
          loading={loading}
          filtered={filtered}
          hasMore={hasMore}
          loadMore={loadMore}
          onAdd={(e, product) => handleAdd(e, product)}
          onProductClick={(product) =>
            history.push({
              pathname: "/product-detail",
              state: { product },
            })
          }
        />

        {/* TOAST */}
        <ToastMessage showToast={showToast} setShowToast={setShowToast} />

        {/* BOTTOM BAR */}
        <BottomBar ref={bottomBarRef} />
      </IonContent>
    </IonPage>
  );
};

export default Home;
