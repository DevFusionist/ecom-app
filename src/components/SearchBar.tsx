import React, { useEffect, useRef, useState } from "react";
import { IonSearchbar, createAnimation } from "@ionic/react";
import "./SearchBar.css";

type Props = {
  query: string;
  setQuery: (value: string) => void;
};

export default function SearchBar({ query, setQuery }: Props) {
  const searchRef = useRef<HTMLIonSearchbarElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [placeholder, setPlaceholder] = useState("");
  const typingText = "Search products...";
  const [focused, setFocused] = useState(false);

  /* ------------------------------------------------------
     Typing animation
  ------------------------------------------------------ */
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      setPlaceholder(typingText.slice(0, index));
      index++;
      if (index > typingText.length) clearInterval(timer);
    }, 70);

    return () => clearInterval(timer);
  }, []);

  /* ------------------------------------------------------
      Search trigger
  ------------------------------------------------------ */

  const triggerSearch = () => {
    const val = searchRef.current?.value?.trim() || "";
    setQuery(val);
    // Dismiss keyboard by blurring the native input
    searchRef.current?.getInputElement().then((input) => input.blur());
  };

  /* Keep typed value synced; avoid clearing on blur by preserving prev on undefined */
  const handleChange = (e: CustomEvent) => {
    // @ts-ignore Ionic event detail typing
    const nextVal = e.detail?.value as string | undefined;
    setQuery(nextVal !== undefined ? nextVal : query);
  };

  /* ------------------------------------------------------
      Prevent keyboard when user presses (X) clear icon
  ------------------------------------------------------ */
  const handleClear = () => {
    setQuery("");

    setTimeout(() => {
      searchRef.current?.getInputElement().then((input) => input.blur());
    }, 20);
  };

  /* ------------------------------------------------------
      Focus animation — also moves built-in icon to right
  ------------------------------------------------------ */
  const animateFocus = () => {
    setFocused(true);

    createAnimation()
      .addElement(containerRef.current!)
      .duration(150)
      .fromTo("transform", "scale(1)", "scale(1.03)")
      .play();
  };

  const animateBlur = () => {
    setFocused(false);

    createAnimation()
      .addElement(containerRef.current!)
      .duration(150)
      .fromTo("transform", "scale(1.03)", "scale(1)")
      .play();
  };

  return (
    <div ref={containerRef} className={`search-box ${focused ? "focused" : ""}`}>
      <IonSearchbar
        ref={searchRef}
        placeholder={placeholder}
        value={query}
        enterkeyhint="search"
        onIonChange={handleChange}
        onKeyUp={(e) => e.key === "Enter" && triggerSearch()}
        onIonClear={handleClear}
        onIonFocus={animateFocus}
        onIonBlur={animateBlur}
        className="native-search"
      />
    </div>
  );
}
