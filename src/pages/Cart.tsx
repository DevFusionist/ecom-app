import React, { useContext } from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonImg,
  IonButton,
  IonButtons,
  IonBackButton,
} from "@ionic/react";
import { CartContext } from "../context/CartContext";
import "./Cart.css";

const Cart: React.FC = () => {
  const cartContext = useContext(CartContext) as any;
  const cart = cartContext?.cart ?? [];
  const removeFromCart = cartContext?.removeFromCart ?? (() => {});
  const removeAllFromCart = cartContext?.removeAllFromCart ?? (() => {});

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/home" />
          </IonButtons>
          <IonTitle>Cart</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        {cart.length === 0 && <h3>Your cart is empty</h3>}

        {cart.map((entry: any) => (
          <div className="cart-item" key={entry.product.id}>
            <IonImg src={entry.product.image} className="cart-img" />
            <div>
              <h4>{entry.product.name}</h4>
              <p>
                ₹{entry.product.price} × {entry.quantity} = ₹
                {entry.product.price * entry.quantity}
              </p>
              <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                <IonButton
                  size="small"
                  onClick={() => removeFromCart(entry.product.id)}
                >
                  Remove
                </IonButton>
                <IonButton
                  size="small"
                  color="danger"
                  onClick={() => removeAllFromCart(entry.product.id)}
                >
                  Remove all
                </IonButton>
              </div>
            </div>
          </div>
        ))}
      </IonContent>
    </IonPage>
  );
};

export default Cart;
