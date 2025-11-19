import React, { useState, useEffect } from "react";
import {
  IonModal,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonContent,
  IonRange,
  IonItem,
  IonLabel,
  IonList,
  IonRadioGroup,
  IonRadio,
  IonCheckbox,
} from "@ionic/react";

import "./FilterSheet.css";

export interface FilterOptions {
  minPrice: number;
  maxPrice: number;
  categories: string[];
  rating: number;
  sort: "relevance" | "low-high" | "high-low";
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  activeFilters: FilterOptions;
  onApply: (filters: FilterOptions) => void;
}

const categoriesList = ["Shoes", "Sunglasses", "Backpack", "Watch"];

const FilterSheet: React.FC<Props> = ({
  isOpen,
  onClose,
  activeFilters,
  onApply,
}) => {
  const [filters, setFilters] = useState<FilterOptions>(activeFilters);

  useEffect(() => {
    setFilters(activeFilters);
  }, [activeFilters, isOpen]);

  const toggleCategory = (cat: string) => {
    setFilters((prev) => {
      const exists = prev.categories.includes(cat);
      return {
        ...prev,
        categories: exists
          ? prev.categories.filter((c) => c !== cat)
          : [...prev.categories, cat],
      };
    });
  };

  const resetFilters = () => {
    const defaults: FilterOptions = {
      minPrice: 0,
      maxPrice: 10000,
      categories: [] as string[],
      rating: 0,
      sort: "relevance",
    };
    setFilters(defaults);
    onApply(defaults);
  };

  return (
    <IonModal
      isOpen={isOpen}
      onDidDismiss={onClose}
      initialBreakpoint={1}
      breakpoints={[0.5, 1]}
      handleBehavior="cycle"
      className="filter-fullscreen-modal"
    >
      <IonHeader>
        <IonToolbar>
          <IonTitle>Filters</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={onClose}>Close</IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent className="filter-content">
        {/* PRICE RANGE */}
        <IonList>
          <IonItem lines="full">
            <IonLabel className="section-label">Price Range</IonLabel>
          </IonItem>

          <div className="range-area">
            <IonRange
              dualKnobs={true}
              min={0}
              max={10000}
              step={100}
              value={{ lower: filters.minPrice, upper: filters.maxPrice }}
              onIonChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  minPrice: (e.detail.value as any).lower,
                  maxPrice: (e.detail.value as any).upper,
                }))
              }
            ></IonRange>
            <div className="range-values">
              ₹{filters.minPrice} - ₹{filters.maxPrice}
            </div>
          </div>

          {/* CATEGORIES */}
          <IonItem lines="full">
            <IonLabel className="section-label">Categories</IonLabel>
          </IonItem>

          {categoriesList.map((cat) => (
            <IonItem key={cat}>
              <IonLabel>{cat}</IonLabel>
              <IonCheckbox
                checked={filters.categories.includes(cat)}
                onIonChange={() => toggleCategory(cat)}
              />
            </IonItem>
          ))}

          {/* RATING */}
          <IonItem lines="full">
            <IonLabel className="section-label">Minimum Rating</IonLabel>
          </IonItem>

          <IonRange
            min={0}
            max={5}
            step={0.5}
            pin={true}
            value={filters.rating}
            onIonChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                rating: e.detail.value as number,
              }))
            }
          ></IonRange>
          <div className="range-values">{filters.rating} ★ & up</div>

          {/* SORT */}
          <IonItem lines="full">
            <IonLabel className="section-label">Sort By</IonLabel>
          </IonItem>

          <IonRadioGroup
            value={filters.sort}
            onIonChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                sort: e.detail.value,
              }))
            }
          >
            <IonItem>
              <IonLabel>Relevance</IonLabel>
              <IonRadio value="relevance" />
            </IonItem>

            <IonItem>
              <IonLabel>Price: Low → High</IonLabel>
              <IonRadio value="low-high" />
            </IonItem>

            <IonItem>
              <IonLabel>Price: High → Low</IonLabel>
              <IonRadio value="high-low" />
            </IonItem>
          </IonRadioGroup>
        </IonList>

        {/* ACTION BUTTONS */}
        <div className="action-buttons">
           <IonButton fill="outline" onClick={() => {resetFilters(); onClose();}} > 
            Reset
          </IonButton>

          <IonButton
            onClick={() => {
              onApply(filters);
              onClose();
            }}
          >
            Apply
          </IonButton>
        </div>
      </IonContent>
    </IonModal>
  );
};

export default FilterSheet;
