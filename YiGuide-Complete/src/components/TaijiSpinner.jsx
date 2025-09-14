import { motion, AnimatePresence } from 'framer-motion';

const TaijiSpinner = ({ isSpinning, isOverlay = false }) => {
  const spinnerContent = (
    <motion.div
      className={isOverlay ? "w-24 h-24" : "w-16 h-16 mx-auto mb-4"}
      animate={isSpinning ? { rotate: 360 } : { rotate: 0 }}
      transition={{ 
        duration: 1, 
        ease: "easeInOut",
        repeat: isSpinning ? Infinity : 0,
        repeatType: "loop"
      }}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg">
        <circle cx="50" cy="50" r="48" fill="white" stroke="#333" strokeWidth="2"/>
        <path d="M50 2 A48 48 0 0 1 50 98 A24 24 0 0 1 50 50 A24 24 0 0 0 50 2" fill="#333"/>
        <circle cx="50" cy="26" r="8" fill="white"/>
        <circle cx="50" cy="74" r="8" fill="#333"/>
      </svg>
    </motion.div>
  );

  if (isOverlay) {
    return (
      <AnimatePresence>
        {isSpinning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black bg-opacity-20 backdrop-blur-sm z-50"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0
            }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="scroll-frame"
            >
              <div className="scroll-inner flex flex-col items-center justify-center p-8">
                {spinnerContent}
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-center text-stone-600 font-medium mt-4"
                >
                  Drawing wisdom...
                </motion.p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  return spinnerContent;
};

export default TaijiSpinner;