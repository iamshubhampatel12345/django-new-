import { motion } from 'motion/react';
import { ArrowRight, ArrowDown } from 'lucide-react';

interface FlowStep {
  icon: string;
  title: string;
  description: string;
  color?: string;
}

interface VisualFlowProps {
  title: string;
  steps: FlowStep[];
  darkMode: boolean;
  direction?: 'horizontal' | 'vertical';
  description?: string;
}

export function VisualFlow({ 
  title, 
  steps, 
  darkMode, 
  direction = 'horizontal',
  description 
}: VisualFlowProps) {
  const isHorizontal = direction === 'horizontal';
  
  return (
    <div className={`mb-8 p-6 rounded-2xl ${
      darkMode ? 'bg-gradient-to-br from-indigo-900 to-purple-900' : 'bg-gradient-to-br from-indigo-50 to-purple-50'
    } shadow-lg border-2 ${
      darkMode ? 'border-indigo-700' : 'border-indigo-200'
    }`}>
      <h3 className={`text-2xl mb-2 font-bold ${
        darkMode ? 'text-white' : 'text-gray-900'
      }`}>
        🔄 {title}
      </h3>
      
      {description && (
        <p className={`mb-6 text-lg ${
          darkMode ? 'text-gray-200' : 'text-gray-700'
        }`}>
          {description}
        </p>
      )}
      
      <div className={`flex ${
        isHorizontal 
          ? 'flex-row overflow-x-auto pb-4' 
          : 'flex-col'
      } gap-4 items-center`}>
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.2 }}
            className="flex items-center gap-4"
          >
            {/* Flow Step Card */}
            <div className={`
              ${isHorizontal ? 'min-w-[240px]' : 'w-full'}
              p-5 rounded-xl border-2 shadow-lg
              ${darkMode ? 'bg-gray-800 border-gray-600' : 'bg-white border-gray-200'}
              hover:scale-105 transition-transform duration-300
            `}>
              <div className="text-center">
                <div className="text-5xl mb-3">
                  {step.icon}
                </div>
                <h4 className={`text-lg font-bold mb-2 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {step.title}
                </h4>
                <p className={`text-sm ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {step.description}
                </p>
                
                {/* Step Number Badge */}
                <div className={`inline-block mt-3 px-3 py-1 rounded-full text-sm font-bold ${
                  step.color 
                    ? `bg-${step.color}-500 text-white`
                    : darkMode 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-blue-500 text-white'
                }`}>
                  Step {index + 1}
                </div>
              </div>
            </div>
            
            {/* Arrow between steps */}
            {index < steps.length - 1 && (
              <div className={`flex items-center justify-center ${
                isHorizontal ? '' : 'my-2'
              }`}>
                {isHorizontal ? (
                  <ArrowRight className={`w-8 h-8 ${
                    darkMode ? 'text-yellow-400' : 'text-yellow-600'
                  } animate-pulse`} />
                ) : (
                  <ArrowDown className={`w-8 h-8 ${
                    darkMode ? 'text-yellow-400' : 'text-yellow-600'
                  } animate-pulse`} />
                )}
              </div>
            )}
          </motion.div>
        ))}
      </div>
      
      {/* Summary Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: steps.length * 0.2 + 0.3 }}
        className={`mt-6 p-4 rounded-xl ${
          darkMode 
            ? 'bg-black/30 border border-yellow-700' 
            : 'bg-white/70 border border-yellow-300'
        }`}
      >
        <p className={`text-center font-semibold ${
          darkMode ? 'text-yellow-300' : 'text-yellow-700'
        }`}>
          ✨ Follow these {steps.length} steps in order for best results!
        </p>
      </motion.div>
    </div>
  );
}
