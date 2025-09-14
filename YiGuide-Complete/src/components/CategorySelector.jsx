import { motion } from 'framer-motion';

const CategorySelector = ({ selectedCategory, onCategoryChange }) => {
  const categories = [
    { id: 'study', name: 'Study', icon: '📚', color: 'bg-blue-100 text-blue-700' },
    { id: 'life', name: 'Life', icon: '🌱', color: 'bg-green-100 text-green-700' },
    { id: 'psychology', name: 'Psychology', icon: '🧠', color: 'bg-purple-100 text-purple-700' },
    { id: 'entrepreneurship', name: 'Business', icon: '💼', color: 'bg-orange-100 text-orange-700' }
  ];

  return (
    <div className="mb-6">
      <h3 className="text-center text-stone-600 text-sm mb-3 font-medium">
        Choose your focus area:
      </h3>
      <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
        {categories.map((category) => (
          <motion.button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`p-3 rounded-lg border-2 transition-all ${
              selectedCategory === category.id
                ? 'border-stone-400 bg-stone-100'
                : 'border-stone-200 bg-white hover:border-stone-300'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="text-center">
              <div className="text-2xl mb-1">{category.icon}</div>
              <div className="text-sm font-medium text-stone-700">
                {category.name}
              </div>
            </div>
          </motion.button>
        ))}
      </div>
      
      {selectedCategory && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-xs text-stone-500 mt-3"
        >
          Drawing wisdom for: <span className="font-medium capitalize">{selectedCategory}</span>
        </motion.p>
      )}
    </div>
  );
};

export default CategorySelector;