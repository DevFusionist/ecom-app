import React from "react";
import { IonToast } from "@ionic/react";

type Props = {
  showToast: boolean;
  setShowToast: (v: boolean) => void;
};

export default function ToastMessage({ showToast, setShowToast }: Props) {
  return (
    <IonToast
      isOpen={showToast}
      message="Added to cart"
      duration={1200}
      onDidDismiss={() => setShowToast(false)}
      position="top"
      color="success"
    />
  );
}
