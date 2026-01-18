import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import FlashCard from "../components/FlashCard";
import useKeyboard from "../hooks/useKeyboard";
import { getCards } from "../data/storage";
import "../styles/FlashcardPage.css";

export default function FlashcardPage({ userId }) {
  const [cards, setCards] = useState([]);
  const [index, setIndex] = useState(0);
  const [showTranslation, setShowTranslation] = useState(false);
  const navigate = useNavigate();

  // Doim storage'dan olish
  const loadCards = () => {
    const saved = getCards(userId) || [];
    setCards(saved);
  };

  useEffect(() => {
    loadCards();
  }, [userId]);

  const nextCard = () => setIndex((i) => (i + 1) % cards.length);
  const prevCard = () => setIndex((i) => (i - 1 + cards.length) % cards.length);
  const flipCard = () => setShowTranslation((prev) => !prev);

  useKeyboard({
    up: nextCard,
    down: prevCard,
    flip: flipCard,
    space: flipCard,
  });

  if (!cards.length)
    return (
      <div className="fc-empty">
        Lug‘at mavjud emas, iltimos qo‘shing.
        <button
          onClick={() => navigate("/manage")}
          className="fc-btn-add"
        >
          Qo‘shish
        </button>
      </div>
    );

  return (
    <div className="fc-cosmos-page">
      <div className="cosmic-background">
        <div className="star"></div>
        <div className="star"></div>
        <div className="star"></div>
        <div className="shooting-star"></div>
        <div className="shooting-star"></div>
        <div className="nebula"></div>
      </div>

      <div className="fc-card-area">
        <FlashCard
          card={cards[index]}
          showTranslation={showTranslation}
          onFlip={flipCard}
        />
      </div>

      <div className="fc-controls">
        <button onClick={prevCard} className="fc-btn">⬇ Oldingi</button>
        <button onClick={nextCard} className="fc-btn">⬆ Keyingi</button>
        <button onClick={flipCard} className="fc-btn fc-btn-flip">🔄 Flip</button>
      </div>

      <button
        onClick={() => navigate("/manage")}
        className="fc-btn-floating"
      >
        +
      </button>
    </div>
  );
}
