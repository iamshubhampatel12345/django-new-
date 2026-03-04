import { motion } from 'motion/react';
import { useState } from 'react';
import { CheckCircle, XCircle, Trophy, Lightbulb } from 'lucide-react';

interface QuizOption {
  text: string;
  isCorrect: boolean;
  explanation?: string;
}

interface ChallengeQuestion {
  question: string;
  options: QuizOption[];
  hint?: string;
}

interface InteractiveChallengeProps {
  title: string;
  questions: ChallengeQuestion[];
  darkMode: boolean;
}

export function InteractiveChallenge({ 
  title, 
  questions, 
  darkMode 
}: InteractiveChallengeProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return; // Already answered
    
    setSelectedAnswer(index);
    if (questions[currentQuestion].options[index].isCorrect) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowHint(false);
    } else {
      setCompleted(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowHint(false);
    setScore(0);
    setCompleted(false);
  };

  if (completed) {
    const percentage = Math.round((score / questions.length) * 100);
    
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`mb-8 p-8 rounded-2xl text-center ${
          darkMode 
            ? 'bg-gradient-to-br from-purple-900 to-pink-900' 
            : 'bg-gradient-to-br from-purple-200 to-pink-200'
        } shadow-xl`}
      >
        <Trophy className={`w-24 h-24 mx-auto mb-4 ${
          percentage >= 80 ? 'text-yellow-400' : percentage >= 60 ? 'text-gray-400' : 'text-orange-400'
        }`} />
        
        <h3 className={`text-3xl font-bold mb-4 ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Quiz Complete! 🎉
        </h3>
        
        <div className={`text-6xl font-bold mb-4 ${
          percentage >= 80 
            ? 'text-green-400' 
            : percentage >= 60 
              ? 'text-yellow-400' 
              : 'text-orange-400'
        }`}>
          {percentage}%
        </div>
        
        <p className={`text-xl mb-6 ${
          darkMode ? 'text-gray-200' : 'text-gray-700'
        }`}>
          You got {score} out of {questions.length} correct!
        </p>
        
        <div className={`mb-6 p-4 rounded-xl ${
          darkMode ? 'bg-black/30' : 'bg-white/50'
        }`}>
          <p className={`text-lg ${
            darkMode ? 'text-white' : 'text-gray-800'
          }`}>
            {percentage >= 80 
              ? '🌟 Excellent! You\'re a Django superstar!'
              : percentage >= 60
                ? '👍 Good job! Keep practicing to master this!'
                : '💪 Don\'t give up! Review the material and try again!'}
          </p>
        </div>
        
        <button
          onClick={resetQuiz}
          className={`px-8 py-3 rounded-xl font-bold text-white ${
            darkMode 
              ? 'bg-blue-600 hover:bg-blue-500' 
              : 'bg-blue-500 hover:bg-blue-600'
          } transition-colors shadow-lg`}
        >
          Try Again 🔄
        </button>
      </motion.div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className={`mb-8 p-6 rounded-2xl ${
      darkMode ? 'bg-gray-800' : 'bg-white'
    } shadow-lg`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className={`text-2xl font-bold ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          🎮 {title}
        </h3>
        <div className={`text-sm font-semibold px-4 py-2 rounded-full ${
          darkMode ? 'bg-blue-900 text-blue-300' : 'bg-blue-100 text-blue-700'
        }`}>
          Question {currentQuestion + 1} / {questions.length}
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className={`h-2 rounded-full mb-6 overflow-hidden ${
        darkMode ? 'bg-gray-700' : 'bg-gray-200'
      }`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
        />
      </div>
      
      {/* Question */}
      <div className={`p-5 rounded-xl mb-6 ${
        darkMode ? 'bg-gray-700' : 'bg-gray-50'
      }`}>
        <p className={`text-xl font-semibold ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          {question.question}
        </p>
      </div>
      
      {/* Options */}
      <div className="space-y-3 mb-6">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === index;
          const isCorrect = option.isCorrect;
          const showResult = selectedAnswer !== null;
          
          return (
            <motion.button
              key={index}
              onClick={() => handleAnswer(index)}
              disabled={selectedAnswer !== null}
              whileHover={{ scale: selectedAnswer === null ? 1.02 : 1 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full p-4 rounded-xl text-left flex items-center gap-3 border-2 transition-all ${
                !showResult
                  ? darkMode
                    ? 'bg-gray-700 border-gray-600 hover:border-blue-500'
                    : 'bg-gray-50 border-gray-200 hover:border-blue-400'
                  : isSelected
                    ? isCorrect
                      ? 'bg-green-100 dark:bg-green-900/30 border-green-500'
                      : 'bg-red-100 dark:bg-red-900/30 border-red-500'
                    : isCorrect
                      ? 'bg-green-100 dark:bg-green-900/30 border-green-500'
                      : darkMode
                        ? 'bg-gray-700 border-gray-600'
                        : 'bg-gray-50 border-gray-200'
              } ${selectedAnswer !== null ? 'cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                !showResult
                  ? darkMode
                    ? 'bg-gray-600 text-gray-300'
                    : 'bg-gray-200 text-gray-600'
                  : isSelected
                    ? isCorrect
                      ? 'bg-green-500 text-white'
                      : 'bg-red-500 text-white'
                    : isCorrect
                      ? 'bg-green-500 text-white'
                      : darkMode
                        ? 'bg-gray-600 text-gray-300'
                        : 'bg-gray-200 text-gray-600'
              }`}>
                {!showResult ? (
                  String.fromCharCode(65 + index)
                ) : isSelected ? (
                  isCorrect ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />
                ) : isCorrect ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  String.fromCharCode(65 + index)
                )}
              </div>
              
              <span className={`flex-1 font-medium ${
                darkMode ? 'text-gray-200' : 'text-gray-800'
              }`}>
                {option.text}
              </span>
            </motion.button>
          );
        })}
      </div>
      
      {/* Explanation */}
      {selectedAnswer !== null && question.options[selectedAnswer].explanation && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mb-6 p-4 rounded-xl ${
            question.options[selectedAnswer].isCorrect
              ? darkMode
                ? 'bg-green-900/30 border border-green-700'
                : 'bg-green-50 border border-green-300'
              : darkMode
                ? 'bg-yellow-900/30 border border-yellow-700'
                : 'bg-yellow-50 border border-yellow-300'
          }`}
        >
          <p className={`${
            question.options[selectedAnswer].isCorrect
              ? darkMode ? 'text-green-300' : 'text-green-700'
              : darkMode ? 'text-yellow-300' : 'text-yellow-700'
          }`}>
            <strong>💡 Explanation:</strong> {question.options[selectedAnswer].explanation}
          </p>
        </motion.div>
      )}
      
      {/* Hint */}
      {question.hint && selectedAnswer === null && (
        <div className="mb-6">
          {!showHint ? (
            <button
              onClick={() => setShowHint(true)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                darkMode 
                  ? 'bg-yellow-900/30 text-yellow-300 hover:bg-yellow-900/50' 
                  : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
              } transition-colors`}
            >
              <Lightbulb className="w-5 h-5" />
              <span>Show Hint</span>
            </button>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 rounded-xl ${
                darkMode 
                  ? 'bg-yellow-900/30 border border-yellow-700' 
                  : 'bg-yellow-50 border border-yellow-300'
              }`}
            >
              <p className={`flex items-start gap-2 ${
                darkMode ? 'text-yellow-300' : 'text-yellow-700'
              }`}>
                <Lightbulb className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>{question.hint}</span>
              </p>
            </motion.div>
          )}
        </div>
      )}
      
      {/* Next Button */}
      {selectedAnswer !== null && (
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={nextQuestion}
          className={`w-full py-3 rounded-xl font-bold text-white ${
            darkMode 
              ? 'bg-purple-600 hover:bg-purple-500' 
              : 'bg-purple-500 hover:bg-purple-600'
          } transition-colors shadow-lg`}
        >
          {currentQuestion < questions.length - 1 ? 'Next Question →' : 'Finish Quiz 🏁'}
        </motion.button>
      )}
      
      {/* Score Display */}
      <div className={`mt-4 text-center text-sm ${
        darkMode ? 'text-gray-400' : 'text-gray-600'
      }`}>
        Current Score: <span className="font-bold">{score} / {currentQuestion + (selectedAnswer !== null ? 1 : 0)}</span>
      </div>
    </div>
  );
}
