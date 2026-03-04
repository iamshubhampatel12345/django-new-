import { motion } from 'motion/react';
import { CheckCircle, Circle } from 'lucide-react';

interface Step {
  title: string;
  description: string;
  code?: string;
  language?: string;
  note?: string;
  image?: string;
}

interface StepByStepProps {
  steps: Step[];
  darkMode: boolean;
  title?: string;
}

export function StepByStep({ steps, darkMode, title }: StepByStepProps) {
  return (
    <div className={`mb-8 p-6 rounded-2xl ${
      darkMode ? 'bg-gray-800' : 'bg-white'
    } shadow-lg`}>
      {title && (
        <h3 className={`text-2xl mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          {title}
        </h3>
      )}
      
      <div className="space-y-6">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.15 }}
            className="relative"
          >
            {/* Connection Line */}
            {index < steps.length - 1 && (
              <div className={`absolute left-5 top-12 w-0.5 h-full ${
                darkMode ? 'bg-green-700' : 'bg-green-300'
              }`} />
            )}
            
            <div className="flex gap-4">
              {/* Step Number Circle */}
              <div className="flex-shrink-0">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  darkMode 
                    ? 'bg-green-600 text-white' 
                    : 'bg-green-500 text-white'
                } shadow-lg font-bold relative z-10`}>
                  {index + 1}
                </div>
              </div>
              
              {/* Step Content */}
              <div className="flex-1">
                <h4 className={`text-xl mb-2 font-semibold ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {step.title}
                </h4>
                
                <p className={`mb-3 leading-relaxed ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {step.description}
                </p>
                
                {step.code && (
                  <div className={`p-4 rounded-lg overflow-x-auto ${
                    darkMode ? 'bg-gray-900' : 'bg-gray-50'
                  } border ${
                    darkMode ? 'border-gray-700' : 'border-gray-200'
                  }`}>
                    <pre className={`text-sm ${
                      darkMode ? 'text-gray-200' : 'text-gray-800'
                    }`}>
                      <code>{step.code}</code>
                    </pre>
                  </div>
                )}
                
                {step.note && (
                  <div className={`mt-3 p-3 rounded-lg ${
                    darkMode 
                      ? 'bg-blue-900/30 border border-blue-700' 
                      : 'bg-blue-50 border border-blue-200'
                  }`}>
                    <p className={`flex items-start gap-2 text-sm ${
                      darkMode ? 'text-blue-300' : 'text-blue-700'
                    }`}>
                      <span className="text-lg">💡</span>
                      <span>{step.note}</span>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Completion Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: steps.length * 0.15 + 0.3 }}
        className={`mt-6 p-4 rounded-xl text-center ${
          darkMode 
            ? 'bg-green-900/30 border border-green-700' 
            : 'bg-green-50 border border-green-300'
        }`}
      >
        <div className="flex items-center justify-center gap-2">
          <CheckCircle className={`w-6 h-6 ${
            darkMode ? 'text-green-400' : 'text-green-600'
          }`} />
          <span className={`font-semibold ${
            darkMode ? 'text-green-300' : 'text-green-700'
          }`}>
            Complete all {steps.length} steps to master this section! 🎯
          </span>
        </div>
      </motion.div>
    </div>
  );
}
