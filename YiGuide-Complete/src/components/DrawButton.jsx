import { motion } from 'framer-motion';

const DrawButton = ({ onDraw, isDrawing }) => {
  return (
    <motion.button
      onClick={onDraw}
      disabled={isDrawing}
      className="scroll-frame mx-auto block"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="scroll-inner px-8 py-4">
        <motion.span 
          className="text-xl font-semibold text-stone-700"
          animate={isDrawing ? { opacity: 0.6 } : { opacity: 1 }}
        >
          {isDrawing ? "Drawing..." : "Draw a Hexagram"}
        </motion.span>
      </div>
    </motion.button>
  );
};

export default DrawButton;