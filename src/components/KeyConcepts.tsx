import { motion } from 'motion/react';
import { Star, Zap, Target, Rocket } from 'lucide-react';

interface ConceptItem {
  icon?: 'star' | 'zap' | 'target' | 'rocket';
  title: string;
  description: string;
  example?: string;
}

interface KeyConceptsProps {
  concepts: ConceptItem[];
  darkMode: boolean;
  title?: string;
}

const iconMap = {
  star: Star,
  zap: Zap,
  target: Target,
  rocket: Rocket
};

export function KeyConcepts({ concepts, darkMode, title = 'Key Concepts' }: KeyConceptsProps) {
  return (
    <div className={`mb-8 p-6 rounded-2xl ${
      darkMode ? 'bg-gradient-to-br from-orange-900 to-red-900' : 'bg-gradient-to-br from-orange-50 to-red-50'
    } shadow-lg border-2 ${
      darkMode ? 'border-orange-700' : 'border-orange-200'
    }`}>
      <h3 className={`text-2xl mb-6 font-bold ${
        darkMode ? 'text-white' : 'text-gray-900'
      }`}>
        🔑 {title}
      </h3>
      
      <div className="grid md:grid-cols-2 gap-4">
        {concepts.map((concept, index) => {
          const Icon = concept.icon ? iconMap[concept.icon] : Star;
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-5 rounded-xl ${
                darkMode ? 'bg-gray-800' : 'bg-white'
              } shadow-md hover:shadow-xl transition-shadow`}
            >
              <div className="flex items-start gap-4">
                <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${
                  darkMode 
                    ? 'bg-gradient-to-br from-orange-500 to-red-500' 
                    : 'bg-gradient-to-br from-orange-400 to-red-400'
                } shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                
                <div className="flex-1">
                  <h4 className={`text-lg font-bold mb-2 ${
                    darkMode ? 'text-orange-300' : 'text-orange-700'
                  }`}>
                    {concept.title}
                  </h4>
                  
                  <p className={`mb-3 text-sm leading-relaxed ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {concept.description}
                  </p>
                  
                  {concept.example && (
                    <div className={`p-3 rounded-lg text-sm ${
                      darkMode 
                        ? 'bg-gray-900 border border-gray-700' 
                        : 'bg-gray-50 border border-gray-200'
                    }`}>
                      <p className={`font-mono ${
                        darkMode ? 'text-green-400' : 'text-green-700'
                      }`}>
                        💡 {concept.example}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: concepts.length * 0.1 + 0.3 }}
        className={`mt-6 p-4 rounded-xl text-center ${
          darkMode 
            ? 'bg-black/30 border border-orange-700' 
            : 'bg-white/70 border border-orange-300'
        }`}
      >
        <p className={`font-semibold ${
          darkMode ? 'text-orange-300' : 'text-orange-700'
        }`}>
          ⭐ Master these {concepts.length} concepts to level up your Django skills!
        </p>
      </motion.div>
    </div>
  );
}
