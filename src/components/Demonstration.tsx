import { motion } from 'motion/react';
import { Play, Eye, Code } from 'lucide-react';
import { useState } from 'react';

interface DemonstrationProps {
  title: string;
  description: string;
  inputExample?: string;
  outputExample?: string;
  codeExample?: string;
  visualDescription?: string;
  darkMode: boolean;
}

export function Demonstration({
  title,
  description,
  inputExample,
  outputExample,
  codeExample,
  visualDescription,
  darkMode
}: DemonstrationProps) {
  const [showCode, setShowCode] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`mb-8 p-6 rounded-2xl ${
        darkMode ? 'bg-gradient-to-br from-purple-900 to-blue-900' : 'bg-gradient-to-br from-purple-100 to-blue-100'
      } shadow-lg border-2 ${
        darkMode ? 'border-purple-700' : 'border-purple-300'
      }`}
    >
      <div className="flex items-center gap-3 mb-4">
        <Play className={`w-8 h-8 ${
          darkMode ? 'text-purple-400' : 'text-purple-600'
        }`} />
        <h3 className={`text-2xl font-bold ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          🎬 Live Demonstration: {title}
        </h3>
      </div>
      
      <p className={`mb-6 text-lg leading-relaxed ${
        darkMode ? 'text-gray-200' : 'text-gray-800'
      }`}>
        {description}
      </p>
      
      {/* Visual Flow */}
      {visualDescription && (
        <div className={`mb-6 p-5 rounded-xl ${
          darkMode ? 'bg-black/30' : 'bg-white/70'
        }`}>
          <div className="flex items-center gap-2 mb-3">
            <Eye className={`w-5 h-5 ${
              darkMode ? 'text-yellow-400' : 'text-yellow-600'
            }`} />
            <h4 className={`text-lg font-semibold ${
              darkMode ? 'text-yellow-300' : 'text-yellow-700'
            }`}>
              How it Works:
            </h4>
          </div>
          <p className={`leading-relaxed ${
            darkMode ? 'text-gray-200' : 'text-gray-700'
          }`}>
            {visualDescription}
          </p>
        </div>
      )}
      
      {/* Input/Output Display */}
      {(inputExample || outputExample) && (
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          {inputExample && (
            <div className={`p-4 rounded-xl ${
              darkMode ? 'bg-blue-900/40' : 'bg-blue-50'
            } border-2 ${
              darkMode ? 'border-blue-700' : 'border-blue-300'
            }`}>
              <h4 className={`text-sm font-bold mb-2 uppercase ${
                darkMode ? 'text-blue-300' : 'text-blue-700'
              }`}>
                📥 Input
              </h4>
              <pre className={`text-sm overflow-x-auto ${
                darkMode ? 'text-gray-200' : 'text-gray-800'
              }`}>
                <code>{inputExample}</code>
              </pre>
            </div>
          )}
          
          {outputExample && (
            <div className={`p-4 rounded-xl ${
              darkMode ? 'bg-green-900/40' : 'bg-green-50'
            } border-2 ${
              darkMode ? 'border-green-700' : 'border-green-300'
            }`}>
              <h4 className={`text-sm font-bold mb-2 uppercase ${
                darkMode ? 'text-green-300' : 'text-green-700'
              }`}>
                📤 Output
              </h4>
              <pre className={`text-sm overflow-x-auto ${
                darkMode ? 'text-gray-200' : 'text-gray-800'
              }`}>
                <code>{outputExample}</code>
              </pre>
            </div>
          )}
        </div>
      )}
      
      {/* Code Toggle */}
      {codeExample && (
        <div>
          <button
            onClick={() => setShowCode(!showCode)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg mb-3 ${
              darkMode 
                ? 'bg-purple-700 hover:bg-purple-600' 
                : 'bg-purple-500 hover:bg-purple-600'
            } text-white transition-colors`}
          >
            <Code className="w-5 h-5" />
            <span>{showCode ? 'Hide' : 'Show'} Code</span>
          </button>
          
          {showCode && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={`p-4 rounded-xl ${
                darkMode ? 'bg-gray-900' : 'bg-white'
              } border-2 ${
                darkMode ? 'border-gray-700' : 'border-gray-300'
              } overflow-x-auto`}
            >
              <pre className={`text-sm ${
                darkMode ? 'text-gray-200' : 'text-gray-800'
              }`}>
                <code>{codeExample}</code>
              </pre>
            </motion.div>
          )}
        </div>
      )}
    </motion.div>
  );
}
