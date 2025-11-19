import React from "react";
import { IonGrid, IonRow, IonCol, createAnimation } from "@ionic/react";

const categories = [
  { icon: "https://img.icons8.com/color/96/shoes.png", label: "Shoes" },
  { icon: "https://img.icons8.com/color/96/t-shirt.png", label: "Fashion" },
  { icon: "https://img.icons8.com/color/96/backpack.png", label: "Bags" },
  { icon: "https://img.icons8.com/color/96/headphones.png", label: "Gadgets" },
];

export default function Categories() {
  return (
    <>
      <h3 className="section-title">Categories</h3>

      <IonGrid>
        <IonRow>
          {categories.map((cat, i) => (
            <IonCol size="3" key={i}>
              <div
                className="cat-box"
                onPointerDown={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  createAnimation()
                    .addElement(el)
                    .duration(100)
                    .easing("ease-out")
                    .fromTo("transform", "scale(1)", "scale(0.96)")
                    .play();
                }}
                onPointerUp={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  createAnimation()
                    .addElement(el)
                    .duration(120)
                    .easing("ease-out")
                    .fromTo("transform", "scale(0.96)", "scale(1)")
                    .play();
                }}
                onPointerCancel={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = "scale(1)";
                }}
                onPointerLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = "scale(1)";
                }}
              >
                <img src={cat.icon} alt={cat.label} />
                <p>{cat.label}</p>
              </div>
            </IonCol>
          ))}
        </IonRow>
      </IonGrid>
    </>
  );
}
