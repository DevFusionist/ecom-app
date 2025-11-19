import React, {
  useState,
  forwardRef,
  useImperativeHandle,
  useContext,
} from "react";
import { useHistory } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { IonIcon } from "@ionic/react";
import {
  homeOutline,
  home,
  pricetagsOutline,
  pricetags,
  cartOutline,
  cart,
  personOutline,
  person,
} from "ionicons/icons";
import "./BottomBar.css";

// ForwardRef so Home can track cart icon DOM node
const BottomBar = forwardRef((props: any, ref: any) => {
  const [active, setActive] = useState("home");
  const history = useHistory();

  const tabs = [
    { id: "home", label: "Home", icon: homeOutline, iconActive: home },
    {
      id: "categories",
      label: "Categories",
      icon: pricetagsOutline,
      iconActive: pricetags,
    },
    { id: "cart", label: "Cart", icon: cartOutline, iconActive: cart },
    {
      id: "profile",
      label: "Profile",
      icon: personOutline,
      iconActive: person,
    },
  ];

  const cartIconRef = React.useRef<any>(null);

  useImperativeHandle(ref, () => ({
    getCartIcon: () => cartIconRef.current,
  }));

  return (
    <div className="bottom-bar">
      {tabs.map((tab) => (
        <div
          key={tab.id}
          className={`tab-item ${active === tab.id ? "active" : ""}`}
          onClick={() => {
            setActive(tab.id);
            // navigate to relevant route when tapped
            if (tab.id === "home") history.push("/home");
            if (tab.id === "cart") history.push("/cart");
          }}
        >
          <div
            className="icon-wrap"
            ref={tab.id === "cart" ? cartIconRef : null}
          >
            <IonIcon
              icon={active === tab.id ? tab.iconActive : tab.icon}
              className="tab-icon"
            />
            {tab.id === "cart" && <CartBadge />}
          </div>
          <span className="tab-label">{tab.label}</span>

          {active === tab.id && <div className="active-indicator"></div>}
        </div>
      ))}
    </div>
  );
});

// small component to display cart count using context
const CartBadge: React.FC = () => {
  const cartCtx = useContext(CartContext) as any;
  const items = cartCtx?.cart ?? [];
  const count = items.reduce((s: number, it: any) => s + (it.quantity || 0), 0);
  return (
    <span className={`cart-count ${count > 0 ? "visible" : ""}`}>{count}</span>
  );
};

export default BottomBar;
