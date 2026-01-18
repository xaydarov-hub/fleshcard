import { useEffect } from "react";

export default function useKeyboard(actions = {}) {
  useEffect(() => {
    const handleKey = (e) => {
      switch (e.key) {
        case "ArrowUp":
          actions.up && actions.up();
          break;
        case "ArrowDown":
          actions.down && actions.down();
          break;
        case "ArrowLeft":
        case "ArrowRight":
          actions.flip && actions.flip();
          break;
        case " ":
          e.preventDefault();
          actions.space && actions.space();
          break;
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [actions]);
}
