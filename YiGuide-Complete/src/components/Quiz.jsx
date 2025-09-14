import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Quiz = ({ hexagram, onComplete }) => {
  const [showQuiz, setShowQuiz] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [selectedOption, setSelectedOption] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!hexagram?.quiz) return null;

  const { question, type, options, correct_answer, reference_answer } = hexagram.quiz;

  const handleSubmit = () => {
    setIsSubmitted(true);
    setShowAnswer(true);
    
    if (onComplete) {
      const isCorrect = type === 'multiple_choice' 
        ? selectedOption === correct_answer
        : userAnswer.trim().length > 10; // Basic validation for open-ended
      
      onComplete({
        hexagramId: hexagram.id,
        question,
        userAnswer: type === 'multiple_choice' ? options[selectedOption] : userAnswer,
        isCorrect,
        type
      });
    }
  };

  const handleReset = () => {
    setUserAnswer('');
    setSelectedOption(null);
    setShowAnswer(false);
    setIsSubmitted(false);
    setShowQuiz(false);
  };

  return (
    <div className="mt-6">
      {!showQuiz ? (
        <motion.button
          onClick={() => setShowQuiz(true)}
          className="scroll-frame w-full"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="scroll-inner px-4 py-3 text-center">
            <span className="text-stone-700 font-medium">
              🧠 Take Quiz Challenge
            </span>
          </div>
        </motion.button>
      ) : (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="scroll-frame"
          >
            <div className="scroll-inner p-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-stone-700">
                  Quiz Challenge
                </h3>
                <button
                  onClick={() => setShowQuiz(false)}
                  className="text-stone-500 hover:text-stone-700 text-sm"
                >
                  ✕
                </button>
              </div>

              <div className="mb-4">
                <p className="text-sm text-stone-600 leading-relaxed mb-4">
                  {question}
                </p>

                {type === 'open' ? (
                  <textarea
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    placeholder="Share your thoughts..."
                    className="w-full p-3 border border-stone-300 rounded-lg resize-none h-24 text-sm"
                    disabled={isSubmitted}
                  />
                ) : (
                  <div className="space-y-2">
                    {options.map((option, index) => (
                      <label
                        key={index}
                        className={`flex items-center p-2 rounded-lg cursor-pointer transition-colors ${
                          selectedOption === index
                            ? 'bg-stone-200'
                            : 'hover:bg-stone-100'
                        } ${isSubmitted ? 'cursor-not-allowed' : ''}`}
                      >
                        <input
                          type="radio"
                          name="quiz-option"
                          value={index}
                          checked={selectedOption === index}
                          onChange={() => setSelectedOption(index)}
                          disabled={isSubmitted}
                          className="mr-2"
                        />
                        <span className="text-sm text-stone-700">{option}</span>
                        {isSubmitted && index === correct_answer && (
                          <span className="ml-auto text-green-600">✓</span>
                        )}
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {!isSubmitted ? (
                <button
                  onClick={handleSubmit}
                  disabled={
                    (type === 'open' && userAnswer.trim().length < 10) ||
                    (type === 'multiple_choice' && selectedOption === null)
                  }
                  className="w-full bg-stone-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-stone-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Submit Answer
                </button>
              ) : (
                <div className="space-y-3">
                  <AnimatePresence>
                    {showAnswer && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-stone-50 p-3 rounded-lg border-l-4 border-stone-400"
                      >
                        <h4 className="text-sm font-semibold text-stone-700 mb-2">
                          Reference Answer:
                        </h4>
                        <p className="text-sm text-stone-600 leading-relaxed">
                          {reference_answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex gap-2">
                    <button
                      onClick={handleReset}
                      className="flex-1 bg-stone-200 text-stone-700 py-2 px-4 rounded-lg text-sm font-medium hover:bg-stone-300 transition-colors"
                    >
                      Try Again
                    </button>
                    <button
                      onClick={() => setShowQuiz(false)}
                      className="flex-1 bg-stone-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-stone-700 transition-colors"
                    >
                      Close Quiz
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
};

export default Quiz;