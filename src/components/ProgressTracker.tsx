import { motion } from 'motion/react';
import { CheckCircle, Circle, Play } from 'lucide-react';

interface ProgressTrackerProps {
  totalSteps: number;
  currentStep: number;
  stepLabels: string[];
  darkMode: boolean;
}

export function ProgressTracker({ 
  totalSteps, 
  currentStep, 
  stepLabels, 
  darkMode 
}: ProgressTrackerProps) {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className={`mb-8 p-6 rounded-2xl ${
      darkMode ? 'bg-gray-800' : 'bg-white'
    } shadow-lg`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className={`text-xl font-semibold ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          📊 Your Progress
        </h3>
        <span className={`text-2xl font-bold ${
          darkMode ? 'text-green-400' : 'text-green-600'
        }`}>
          {Math.round(progress)}%
        </span>
      </div>
      
      {/* Progress Bar */}
      <div className={`h-4 rounded-full mb-6 overflow-hidden ${
        darkMode ? 'bg-gray-700' : 'bg-gray-200'
      }`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className={`h-full rounded-full ${
            darkMode 
              ? 'bg-gradient-to-r from-green-500 to-blue-500' 
              : 'bg-gradient-to-r from-green-400 to-blue-400'
          }`}
        />
      </div>
      
      {/* Step Indicators */}
      <div className="space-y-3">
        {stepLabels.map((label, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                isCurrent 
                  ? darkMode 
                    ? 'bg-blue-900/40 border-2 border-blue-600' 
                    : 'bg-blue-50 border-2 border-blue-400'
                  : ''
              }`}
            >
              {isCompleted ? (
                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
              ) : isCurrent ? (
                <Play className={`w-6 h-6 flex-shrink-0 ${
                  darkMode ? 'text-blue-400' : 'text-blue-600'
                }`} />
              ) : (
                <Circle className={`w-6 h-6 flex-shrink-0 ${
                  darkMode ? 'text-gray-600' : 'text-gray-400'
                }`} />
              )}
              
              <span className={`flex-1 ${
                isCompleted 
                  ? darkMode ? 'text-green-300' : 'text-green-700'
                  : isCurrent
                    ? darkMode ? 'text-blue-300' : 'text-blue-700'
                    : darkMode ? 'text-gray-500' : 'text-gray-600'
              } font-medium`}>
                {label}
              </span>
              
              {isCompleted && (
                <span className={`text-sm px-2 py-1 rounded ${
                  darkMode ? 'bg-green-900/40 text-green-300' : 'bg-green-100 text-green-700'
                }`}>
                  ✓ Done
                </span>
              )}
              
              {isCurrent && (
                <span className={`text-sm px-2 py-1 rounded ${
                  darkMode ? 'bg-blue-900/40 text-blue-300' : 'bg-blue-100 text-blue-700'
                }`}>
                  In Progress
                </span>
              )}
            </motion.div>
          );
        })}
      </div>
      
      {/* Completion Message */}
      {currentStep === totalSteps && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`mt-6 p-4 rounded-xl text-center ${
            darkMode 
              ? 'bg-gradient-to-r from-green-900 to-blue-900 border-2 border-green-600' 
              : 'bg-gradient-to-r from-green-100 to-blue-100 border-2 border-green-400'
          }`}
        >
          <div className="text-4xl mb-2">🎉</div>
          <p className={`font-bold text-lg ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Amazing! You've completed this section!
          </p>
          <p className={`mt-2 ${
            darkMode ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Ready for the next challenge? 🚀
          </p>
        </motion.div>
      )}
    </div>
  );
}
