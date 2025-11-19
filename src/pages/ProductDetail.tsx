import React, { useContext, useRef, useEffect } from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonContent,
  IonText,
  IonTitle,
  useIonViewDidEnter,
  createAnimation,
  createGesture,
} from "@ionic/react";
import "./ProductDetail.css";
import { CartContext } from "../context/CartContext";
import { useLocation, useHistory } from "react-router-dom";
import { Haptics, ImpactStyle } from "@capacitor/haptics";

const ProductDetail: React.FC<any> = () => {
  const location = useLocation();
  const history = useHistory();

  // read product from navigation state
  const productState = (location as any).state?.product;

  // FIX 👉 Persist product so it does NOT disappear during back transition
  const productRef = useRef(productState);

  // If productState is defined, update the ref
  useEffect(() => {
    if (productState) productRef.current = productState;
  }, [productState]);

  // Always render from ref (never undefined during transition)
  const product = productRef.current;

  // If user enters manually or state missing → redirect silently
  if (!product) {
    history.replace("/home");
    return null; // do not render flicker screen
  }

  const cartCtx = useContext(CartContext);
  if (!cartCtx) {
    // If CartContext is not provided, bail out to avoid runtime errors
    console.warn("CartContext not available");
    return null;
  }
  const { addToCart } = cartCtx;

  const handleAddToCart = () => {
    addToCart(product);

    // fly to cart animation
    const cartWrap = document.querySelector(".icon-wrap");
    if (!cartWrap) return;

    const img = document.createElement("img");
    img.src = product.image;
    img.className = "flying-img";
    document.body.appendChild(img);

    const addBtn = document.querySelector(".pd-add-btn") as HTMLElement | null;
    const fromRect = addBtn?.getBoundingClientRect();

    if (fromRect) {
      img.style.left = fromRect.left + fromRect.width / 2 + "px";
      img.style.top = fromRect.top + "px";
    } else {
      img.style.left = "50%";
      img.style.top = "50%";
    }

    const cartRect = (cartWrap as HTMLElement).getBoundingClientRect();

    requestAnimationFrame(() => {
      img.style.transform = `translate(${
        cartRect.left - (fromRect?.left || 0)
      }px, 
                                     ${cartRect.top - (fromRect?.top || 0)}px) 
                                     scale(0.2)`;
      img.style.opacity = "0.3";
    });

    setTimeout(() => {
      img.remove();
      const badge = document.querySelector(".cart-count");
      if (badge) {
        badge.classList.add("badge-bounce");
        setTimeout(() => badge.classList.remove("badge-bounce"), 450);
      }
    }, 700);
  };

  const headerRef = useRef<HTMLDivElement | null>(null);

  useIonViewDidEnter(() => {
    const header = headerRef.current;
    if (!header) return;

    // Subtle fade-in for header
    createAnimation()
      .addElement(header)
      .duration(300)
      .easing("ease-out")
      .fromTo("opacity", "0", "1")
      .play();

    // Create stretch gesture (pull-down)
    let baseHeight = header.offsetHeight || 260;
    const gesture = createGesture({
      el: header,
      gestureName: "pd-stretch",
      threshold: 0,
      onStart: () => {
        baseHeight = header.offsetHeight || 260;
      },
      onMove: (detail) => {
        if (detail.deltaY > 0) {
          const next = Math.min(340, baseHeight + detail.deltaY * 0.6);
          header.style.height = `${next}px`;
        }
      },
      onEnd: () => {
        const current = header.style.height || `${baseHeight}px`;
        const anim = createAnimation()
          .addElement(header)
          .duration(220)
          .easing("ease-out")
          .fromTo("height", current, `${baseHeight}px`);
        anim.onFinish(() => {
          header.style.height = `${baseHeight}px`;
        });
        anim.play();
      },
    });
    gesture.enable(true);
  });

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/home" />
          </IonButtons>
          <IonTitle>Product Detail</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        {/* HEADER */}
        <div
          className="pd-header"
          style={{
            backgroundImage: `url(${product.image})`,
          }}
          ref={headerRef}
        />

        <div className="pd-body">
          <h1>{product.name}</h1>
          <IonText color="secondary">
            <h2>₹{product.price}</h2>
          </IonText>

          <p>
            This is a premium product made with high-quality materials. Stylish,
            durable, and perfect for daily use.
          </p>

          {/* ADD TO CART BUTTON */}
          <button
            className="pd-add-btn"
            onClick={(e) => {
              const el = document.createElement("div");
              el.className = "plus-one";
              el.textContent = "+1";
              document.body.appendChild(el);

              const rect = (e.target as HTMLElement).getBoundingClientRect();
              el.style.left = rect.left + rect.width / 2 + "px";
              el.style.top = rect.top - 10 + "px";

              requestAnimationFrame(() => el.classList.add("animate"));
              setTimeout(() => el.remove(), 600);

              // Button tap animation
              const btn = e.currentTarget as HTMLButtonElement;
              const downAnim = createAnimation()
                .addElement(btn)
                .duration(150)
                .easing("ease-out")
                .fromTo("transform", "scale(1)", "scale(0.96)");
              downAnim.onFinish(() => {
                createAnimation()
                  .addElement(btn)
                  .duration(120)
                  .easing("ease-out")
                  .fromTo("transform", "scale(0.96)", "scale(1)")
                  .play();
              });
              downAnim.play();

              // Haptic on add
              Haptics.impact({ style: ImpactStyle.Medium }).catch(() => {});

              handleAddToCart();

              // Cart badge bounce
              const badge = document.querySelector(".cart-count") as HTMLElement | null;
              if (badge) {
                createAnimation()
                  .addElement(badge)
                  .duration(220)
                  .easing("ease-out")
                  .keyframes([
                    { offset: 0, transform: "scale(1)" },
                    { offset: 0.5, transform: "scale(1.15)" },
                    { offset: 1, transform: "scale(1)" },
                  ])
                  .play();
              }
            }}
          >
            Add to Cart
          </button>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default ProductDetail;
