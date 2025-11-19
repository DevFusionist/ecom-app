// src/components/ProductCard.tsx
import React, { useEffect, useRef } from "react";
import { IonCard, IonCardContent, IonCardTitle, IonImg, createGesture, createAnimation } from "@ionic/react";
import { Haptics, ImpactStyle, NotificationType } from "@capacitor/haptics";
import type { Product } from "../types/Product";

type Props = {
	product: Product;
	onClick?: () => void;
	onAdd?: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
};

const ProductCard: React.FC<Props> = ({ product, onClick, onAdd }) => {
	const cardRef = useRef<HTMLIonCardElement | null>(null);

	useEffect(() => {
		const card = cardRef.current as unknown as HTMLElement | null;
		if (!card) return;

		let startX = 0;
		let currentX = 0;
		const threshold = 64;

		const gesture = createGesture({
			el: card,
			gestureName: "card-swipe-add",
			threshold: 0,
			onStart: (detail) => {
				startX = detail.currentX;
			},
			onMove: (detail) => {
				currentX = detail.currentX - startX;
				if (currentX > 0) {
					card.style.transform = `translateX(${Math.min(currentX, 72)}px)`;
				}
			},
			onEnd: () => {
				if (currentX > threshold) {
					// success: snap back and trigger onAdd
					const current = card.style.transform || "translateX(0px)";
					createAnimation()
						.addElement(card)
						.duration(180)
						.easing("ease-out")
						.fromTo("transform", current, "translateX(0px)")
						.play();
					// haptic feedback
					Haptics.impact({ style: ImpactStyle.Light }).catch(() => {});
					// fabricate a lightweight event for onAdd
					onAdd?.((new MouseEvent("click") as unknown) as React.MouseEvent<HTMLButtonElement, MouseEvent>);
				} else {
					// cancel: spring back
					const current = card.style.transform || "translateX(0px)";
					createAnimation()
						.addElement(card)
						.duration(160)
						.easing("ease-out")
						.fromTo("transform", current, "translateX(0px)")
						.play();
				}
				currentX = 0;
			},
		});
		gesture.enable(true);
	}, [onAdd]);

	return (
		<IonCard button className="product-card" onClick={onClick} ref={cardRef}>
			<div className="img-wrapper">
				{product.image && <IonImg src={product.image} className="product-img" />}
				<span className="price-badge">₹{product.price}</span>
			</div>

			<IonCardContent>
				<IonCardTitle className="product-title">{product.name}</IonCardTitle>

				{typeof product.rating === "number" && (
					<div aria-label="rating" style={{ fontSize: 12, marginTop: 4 }}>
						{"★".repeat(Math.max(0, Math.min(5, Math.floor(product.rating))))}
						{"☆".repeat(Math.max(0, 5 - Math.floor(product.rating)))}
					</div>
				)}

				<button
					className="add-btn"
					onClick={(e) => {
						e.stopPropagation();
						Haptics.impact({ style: ImpactStyle.Medium }).catch(() => {});
						onAdd?.(e);
					}}
				>
					Add
				</button>
			</IonCardContent>
		</IonCard>
	);
};

export default ProductCard;
