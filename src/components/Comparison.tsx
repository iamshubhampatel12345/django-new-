import { motion } from 'motion/react';
import { X, Check } from 'lucide-react';

interface ComparisonItem {
  label: string;
  description: string;
  pros?: string[];
  cons?: string[];
  bestFor?: string;
}

interface ComparisonProps {
  title: string;
  items: ComparisonItem[];
  darkMode: boolean;
}

export function Comparison({ title, items, darkMode }: ComparisonProps) {
  return (
    <div className={`mb-8 p-6 rounded-2xl ${
      darkMode ? 'bg-gray-800' : 'bg-white'
    } shadow-lg`}>
      <h3 className={`text-2xl mb-6 font-bold ${
        darkMode ? 'text-white' : 'text-gray-900'
      }`}>
        ⚖️ {title}
      </h3>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`p-5 rounded-xl border-2 ${
              darkMode 
                ? 'bg-gray-700 border-gray-600' 
                : 'bg-gray-50 border-gray-200'
            } hover:border-blue-500 transition-all duration-300 hover:shadow-lg`}
          >
            <h4 className={`text-xl font-bold mb-2 ${
              darkMode ? 'text-blue-300' : 'text-blue-600'
            }`}>
              {item.label}
            </h4>
            
            <p className={`mb-4 text-sm ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              {item.description}
            </p>
            
            {item.pros && item.pros.length > 0 && (
              <div className="mb-3">
                <h5 className={`text-sm font-semibold mb-2 ${
                  darkMode ? 'text-green-400' : 'text-green-600'
                }`}>
                  ✅ Pros:
                </h5>
                <ul className="space-y-1">
                  {item.pros.map((pro, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className={`text-sm ${
                        darkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {pro}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {item.cons && item.cons.length > 0 && (
              <div className="mb-3">
                <h5 className={`text-sm font-semibold mb-2 ${
                  darkMode ? 'text-red-400' : 'text-red-600'
                }`}>
                  ❌ Cons:
                </h5>
                <ul className="space-y-1">
                  {item.cons.map((con, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <X className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                      <span className={`text-sm ${
                        darkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {con}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {item.bestFor && (
              <div className={`mt-4 pt-3 border-t ${
                darkMode ? 'border-gray-600' : 'border-gray-200'
              }`}>
                <p className={`text-sm ${
                  darkMode ? 'text-yellow-300' : 'text-yellow-700'
                }`}>
                  <span className="font-semibold">🎯 Best for:</span> {item.bestFor}
                </p>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
