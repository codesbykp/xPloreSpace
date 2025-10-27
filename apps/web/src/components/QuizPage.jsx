"use client";

import { useState, useEffect } from "react";
import {
  Clock,
  Star,
  Sparkles,
  CheckCircle,
  XCircle,
  Award,
  Rocket,
} from "lucide-react";

export default function QuizPage({ user, updateUser }) {
  const [question, setQuestion] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  const [timeLeft, setTimeLeft] = useState(30);
  const [loading, setLoading] = useState(true);
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState(null);
  const [answerSubmitted, setAnswerSubmitted] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  useEffect(() => {
    loadQuestion();
  }, [user]);

  useEffect(() => {
    if (timeLeft > 0 && !answerSubmitted && !showResult) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !answerSubmitted) {
      // Auto-submit when time runs out
      if (selectedOption) {
        handleSubmit();
      }
    }
  }, [timeLeft, answerSubmitted, showResult]);

  const loadQuestion = async () => {
    setLoading(true);
    setShowFeedback(false);
    try {
      const response = await fetch(
        `/api/quiz/question?userId=${user.id}&rank=${user.current_rank}&level=${user.current_level}`,
      );
      const data = await response.json();

      if (response.ok) {
        setQuestion(data.question);
        setTimeLeft(30);
        setSelectedOption(null);
        setShowResult(false);
        setResult(null);
        setAnswerSubmitted(false);
        setShowFeedback(false);
      } else {
        console.error(data.error);
      }
    } catch (error) {
      console.error("Failed to load question:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!selectedOption || answerSubmitted) return;

    setAnswerSubmitted(true);

    try {
      const response = await fetch("/api/quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          questionId: question.id,
          selectedOption,
          timeTaken: 30 - timeLeft,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setResult(data);
        setShowFeedback(true);

        // Update user data if correct
        if (data.isCorrect && data.ospEarned > 0) {
          const updatedUser = {
            ...user,
            total_osp: user.total_osp + data.ospEarned,
            current_rank:
              data.nextRank !== undefined ? data.nextRank : user.current_rank,
            current_level:
              data.nextLevel !== undefined
                ? data.nextLevel
                : user.current_level,
          };
          updateUser(updatedUser);
        }
      }
    } catch (error) {
      console.error("Failed to submit answer:", error);
    }
  };

  const handleNext = () => {
    if (result?.isCorrect) {
      loadQuestion();
    } else {
      // Allow retry on wrong answer
      setShowFeedback(false);
      setAnswerSubmitted(false);
      setSelectedOption(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-[#E8F4FF] to-[#F7F9FC] relative overflow-hidden">
        {/* Animated stars */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <Star
            className="absolute top-20 left-20 text-[#FFD166] opacity-40 animate-pulse"
            size={24}
          />
          <Star
            className="absolute top-40 right-32 text-[#6DCFF6] opacity-30 animate-pulse"
            size={20}
          />
          <Sparkles
            className="absolute bottom-32 left-1/4 text-[#F4976C] opacity-40 animate-pulse"
            size={28}
          />
        </div>
        <div className="text-center relative z-10">
          <div className="text-6xl mb-4 animate-bounce">🚀</div>
          <p className="font-poppins text-xl text-[#1a1a2e]">
            Loading your next mission...
          </p>
        </div>
      </div>
    );
  }

  if (showResult && result && result.newBadges && result.newBadges.length > 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-[#E8F4FF] to-[#F7F9FC]">
        <div className="max-w-2xl w-full">
          <div
            className={`rounded-3xl p-8 md:p-12 text-center ${
              result.isCorrect
                ? "bg-gradient-to-br from-[#06D6A0] to-[#6DCFF6]"
                : "bg-gradient-to-br from-[#FF6B9D] to-[#F4976C]"
            }`}
          >
            <div className="text-8xl mb-6 animate-bounce">
              {result.isCorrect ? "🎉" : "😅"}
            </div>

            <h2 className="font-poppins font-bold text-4xl text-white mb-4">
              {result.isCorrect ? "Mission Complete!" : "Keep Exploring!"}
            </h2>

            {result.isCorrect && result.ospEarned > 0 && (
              <div className="bg-white/20 rounded-2xl p-6 mb-6">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <Sparkles className="text-[#FFD166]" size={32} />
                  <span className="font-poppins font-bold text-5xl text-white">
                    +{result.ospEarned}
                  </span>
                  <span className="font-inter text-xl text-white/90">OSP</span>
                </div>
                <p className="font-inter text-white/90">Points earned!</p>
              </div>
            )}

            {result.funFact && (
              <div className="bg-white/20 rounded-2xl p-6 mb-6 text-left">
                <div className="flex items-start gap-3">
                  <div className="text-3xl">💡</div>
                  <div>
                    <h3 className="font-poppins font-bold text-white mb-2">
                      Fun Fact!
                    </h3>
                    <p className="font-inter text-white/90 leading-relaxed">
                      {result.funFact}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {!result.isCorrect && (
              <div className="bg-white/20 rounded-2xl p-6 mb-6 text-left">
                <div className="flex items-start gap-3">
                  <div className="text-3xl">📚</div>
                  <div>
                    <h3 className="font-poppins font-bold text-white mb-2">
                      Learn More:
                    </h3>
                    <p className="font-inter text-white/90 leading-relaxed">
                      {result.explanation}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-white/20 rounded-2xl p-6 mb-6">
              <div className="flex items-center justify-center gap-3 mb-3">
                <Award className="text-[#FFD166]" size={32} />
                <h3 className="font-poppins font-bold text-2xl text-white">
                  New Badge Unlocked!
                </h3>
              </div>
              {result.newBadges.map((badge) => (
                <div key={badge.id} className="text-white font-inter">
                  <div className="text-4xl mb-2">🏆</div>
                  <p className="font-bold">{badge.name}</p>
                  <p className="text-white/80 text-sm">{badge.description}</p>
                </div>
              ))}
            </div>

            <button
              onClick={handleNext}
              className="bg-white text-[#1a1a2e] font-poppins font-bold text-lg px-8 py-4 rounded-full hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg"
            >
              {result.isCorrect ? "🚀 Next Question" : "🔄 Try Again"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const getTimerColor = () => {
    if (timeLeft > 20) return "#06D6A0";
    if (timeLeft > 10) return "#FFD166";
    return "#FF6B9D";
  };

  return (
    <div className="min-h-screen p-6 md:p-8 flex items-center justify-center bg-gradient-to-br from-[#E8F4FF] to-[#F7F9FC] relative overflow-hidden">
      {/* Animated Space Background with Kids */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        {/* Floating astronaut kids */}
        <div className="absolute top-10 right-20 text-6xl animate-float">
          👨‍🚀
        </div>
        <div className="absolute bottom-32 left-16 text-5xl animate-float-delayed">
          👩‍🚀
        </div>
        <div className="absolute top-1/3 left-10 text-7xl animate-float-slow">
          🪐
        </div>
        <div className="absolute bottom-20 right-1/4 text-6xl animate-float">
          🌟
        </div>
        <div className="absolute top-1/4 right-1/3 text-5xl animate-float-delayed">
          🚀
        </div>
        <div className="absolute bottom-1/3 right-10 text-5xl animate-float-slow">
          🌙
        </div>
        <div className="absolute top-1/2 left-1/3 text-4xl animate-float">
          ⭐
        </div>
      </div>

      <div className="max-w-4xl w-full relative z-10">
        {/* Timer and Progress */}
        <div className="flex justify-between items-center mb-6">
          <div className="bg-white rounded-full px-6 py-3 shadow-lg">
            <span className="font-inter text-sm text-[#6B7280]">
              Rank {user.current_rank + 1} • Level {user.current_level + 1}
            </span>
          </div>
          <div className="bg-white rounded-full px-4 py-2 shadow-lg">
            <span className="font-poppins font-bold text-lg text-[#FFD166]">
              ✨ {user.total_osp} OSP
            </span>
          </div>
          <div
            className="bg-white rounded-full px-6 py-3 shadow-lg flex items-center gap-2"
            style={{ borderColor: getTimerColor(), borderWidth: "3px" }}
          >
            <Clock size={20} style={{ color: getTimerColor() }} />
            <span
              className="font-poppins font-bold text-2xl"
              style={{ color: getTimerColor() }}
            >
              {timeLeft}s
            </span>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl mb-6 relative">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">🌟</div>
            <h2 className="font-poppins font-bold text-2xl md:text-3xl text-[#1a1a2e] leading-tight">
              {question?.question_text}
            </h2>
          </div>

          {/* Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {["A", "B", "C", "D"].map((option) => {
              const optionText = question?.[`option_${option.toLowerCase()}`];
              const isSelected = selectedOption === option;
              const isCorrect =
                result &&
                question?.correct_option &&
                option === question.correct_option.trim();
              const showCorrect = showFeedback && isCorrect;
              const showWrong = showFeedback && isSelected && !isCorrect;

              return (
                <button
                  key={option}
                  onClick={() => !answerSubmitted && setSelectedOption(option)}
                  disabled={answerSubmitted}
                  className={`
                    p-6 rounded-2xl font-inter text-lg text-left transition-all duration-300 relative
                    ${
                      showCorrect
                        ? "bg-gradient-to-r from-[#06D6A0] to-[#6DCFF6] text-white shadow-lg scale-105 ring-4 ring-green-300"
                        : showWrong
                          ? "bg-gradient-to-r from-[#FF6B9D] to-[#F4976C] text-white shadow-lg scale-95 ring-4 ring-red-300"
                          : isSelected
                            ? "bg-gradient-to-r from-[#6DCFF6] to-[#F4976C] text-white shadow-lg scale-105"
                            : "bg-gray-50 text-[#1a1a2e] hover:bg-gray-100 hover:scale-102"
                    }
                    ${answerSubmitted ? "cursor-not-allowed" : "cursor-pointer"}
                  `}
                >
                  {showCorrect && (
                    <CheckCircle
                      className="absolute top-4 right-4 text-white animate-bounce"
                      size={28}
                    />
                  )}
                  {showWrong && (
                    <XCircle
                      className="absolute top-4 right-4 text-white animate-shake"
                      size={28}
                    />
                  )}
                  <span className="font-poppins font-bold mr-3">{option}.</span>
                  {optionText}
                </button>
              );
            })}
          </div>

          {/* Immediate Feedback */}
          {showFeedback && result && (
            <div
              className={`rounded-2xl p-6 mb-4 ${
                result.isCorrect
                  ? "bg-gradient-to-r from-green-50 to-green-100 border-2 border-green-300"
                  : "bg-gradient-to-r from-red-50 to-red-100 border-2 border-red-300"
              }`}
            >
              <div className="flex items-start gap-3">
                {result.isCorrect ? (
                  <div className="text-4xl">🎉</div>
                ) : (
                  <div className="text-4xl">💪</div>
                )}
                <div className="flex-1">
                  <h3
                    className={`font-poppins font-bold text-xl mb-2 ${
                      result.isCorrect ? "text-green-700" : "text-red-700"
                    }`}
                  >
                    {result.isCorrect
                      ? "Correct! Amazing!"
                      : "Not quite! Keep trying!"}
                  </h3>
                  <p
                    className={`font-inter leading-relaxed ${
                      result.isCorrect ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {result.explanation}
                  </p>
                  {result.isCorrect && result.ospEarned > 0 && (
                    <div className="mt-3 flex items-center gap-2">
                      <Sparkles className="text-[#FFD166]" size={24} />
                      <span className="font-poppins font-bold text-2xl text-[#FFD166]">
                        +{result.ospEarned} OSP
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Submit/Next Button */}
        {!showFeedback ? (
          <button
            onClick={handleSubmit}
            disabled={!selectedOption || answerSubmitted}
            className="w-full bg-gradient-to-r from-[#FFD166] to-[#F4976C] text-white font-poppins font-bold text-xl py-5 rounded-2xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {answerSubmitted ? "⏳ Checking..." : "✨ Submit Answer"}
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="w-full bg-gradient-to-r from-[#06D6A0] to-[#6DCFF6] text-white font-poppins font-bold text-xl py-5 rounded-2xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center gap-3"
          >
            {result?.isCorrect ? (
              <>
                <Rocket size={24} />
                Next Question
              </>
            ) : (
              <>🔄 Try Again</>
            )}
          </button>
        )}
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }

        @keyframes float-delayed {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-25px) rotate(-5deg);
          }
        }

        @keyframes float-slow {
          0%, 100% {
            transform: translateY(0px) scale(1);
          }
          50% {
            transform: translateY(-15px) scale(1.05);
          }
        }

        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 7s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }

        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
}
