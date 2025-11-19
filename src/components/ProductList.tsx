import React from "react";
import { IonGrid, IonRow, IonCol, IonInfiniteScroll, IonInfiniteScrollContent } from "@ionic/react";
import Skeleton from "react-loading-skeleton";
import ProductCard from "./ProductCard";
import type { Product } from "../types/Product";

type Props = {
  loading: boolean;
  filtered: Product[];
  onProductClick: (product: Product) => void;
  onAdd: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>, product: Product) => void;
  loadMore: (ev: CustomEvent<void>) => void;
  hasMore: boolean;
};

export default function ProductList({
  loading,
  filtered,
  onProductClick,
  onAdd,
  loadMore,
  hasMore,
}: Props) {
  return (
    <>
      <h3 className="section-title">Trending Now</h3>

      {loading ? (
        <IonGrid>
          <IonRow>
            {Array(6)
              .fill(0)
              .map((_, i) => (
                <IonCol size="6" key={i}>
                  <Skeleton height={200} borderRadius={12} />
                </IonCol>
              ))}
          </IonRow>
        </IonGrid>
      ) : (
        <IonGrid>
          <IonRow>
            {filtered.map((product) => (
              <IonCol size="6" key={product.id}>
                <ProductCard
                  product={product}
                  onClick={() => onProductClick(product)}
                  onAdd={(e) => onAdd(e, product)}
                />
              </IonCol>
            ))}
          </IonRow>
        </IonGrid>
      )}

      <IonInfiniteScroll
        onIonInfinite={loadMore}
        threshold="100px"
        disabled={!hasMore}
      >
        <IonInfiniteScrollContent loadingSpinner="dots" />
      </IonInfiniteScroll>

      {!hasMore && (
        <div style={{ textAlign: "center", padding: 20 }}>
          <p className="muted">No more products found</p>
        </div>
      )}
    </>
  );
}
