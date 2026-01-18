import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCards, addCard, updateCard, deleteCard } from "../data/storage";
import "../styles/ManagePage.css";

export default function ManagePage({ userId }) {
  const [cards, setCards] = useState([]);
  const [newKorean, setNewKorean] = useState("");
  const [newUzbek, setNewUzbek] = useState("");
  const navigate = useNavigate();

  // Load cards on mount
  useEffect(() => {
    setCards(getCards(userId));
  }, [userId]);

  const refreshCards = () => setCards(getCards(userId));

  const handleAdd = () => {
    if (!newKorean.trim() || !newUzbek.trim()) return;
    addCard(userId, { korean: newKorean, uzbek: newUzbek });
    refreshCards();
    setNewKorean("");
    setNewUzbek("");
  };

  const handleDelete = (index) => {
    deleteCard(userId, index);
    refreshCards();
  };

  const handleUpdate = (index, field, value) => {
    const updatedCard = { ...cards[index], [field]: value };
    updateCard(userId, index, updatedCard);
    refreshCards();
  };

  return (
    <div className="manage-cosmos-page">
      <h1>🌌 Manage Lug‘at</h1>

      {/* Add new card */}
      <div className="add-card-form">
        <input
          type="text"
          placeholder="Korean"
          value={newKorean}
          onChange={(e) => setNewKorean(e.target.value)}
        />
        <input
          type="text"
          placeholder="Uzbek"
          value={newUzbek}
          onChange={(e) => setNewUzbek(e.target.value)}
        />
        <button onClick={handleAdd}>➕ Qo‘shish</button>
      </div>

      {/* Cards list */}
      <div className="cards-list">
        {cards.length === 0 && (
          <p className="empty-msg">Lug‘at mavjud emas, iltimos qo‘shing.</p>
        )}

        {cards.map((card, i) => (
          <div key={i} className="manage-card">
            <input
              type="text"
              value={card.korean}
              onChange={(e) => handleUpdate(i, "korean", e.target.value)}
            />
            <input
              type="text"
              value={card.uzbek}
              onChange={(e) => handleUpdate(i, "uzbek", e.target.value)}
            />
            <button className="delete-btn" onClick={() => handleDelete(i)}>
              ❌
            </button>
          </div>
        ))}
      </div>

      <button className="back-btn" onClick={() => navigate("/")}>
        🔙 Back to Flashcards
      </button>
      
    </div>
  );
}
