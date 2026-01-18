import { motion, AnimatePresence } from "framer-motion";
import "../styles/FlashCard.css";

export default function FlashCard({ card, showTranslation, onFlip }) {
  if (!card) return <div className="fc-card-placeholder">Lug‘at bo‘sh...</div>;

  return (
    <div className="fc-card" onClick={onFlip}>
      <AnimatePresence exitBeforeEnter>
        {showTranslation ? (
          <motion.div
            key="back"
            className="fc-card-inner fc-card-back"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.9 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <p>{card.uzbek}</p>
          </motion.div>
        ) : (
          <motion.div
            key="front"
            className="fc-card-inner fc-card-front"
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <p>{card.korean}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
