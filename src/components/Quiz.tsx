import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { QuizQuestion } from "../types";
import { Award, CheckCircle, XCircle, ArrowRight, RefreshCw, Star } from "lucide-react";

export default function Quiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const questions: QuizQuestion[] = [
    {
      id: 1,
      question: "울릉도 고지대에서 맑은 날 육안 관측이 또렷이 가능하며, 울릉도와 독도 사이의 가장 가까운 거리(물리적 지리거리)는 얼마입니까?",
      options: ["55.8 km", "87.4 km", "157.5 km", "216.8 km"],
      correctAnswer: 1, // 87.4 km
      explanation: "울릉도와 독도 간 최단 거리는 87.4km입니다. 이는 일본에서 가장 가까운 오키섬(157.5km)과의 거리보다 곱절 가까워, 대조적 육안 관측성과 영토 자각에 결정적 단초를 줍니다."
    },
    {
      id: 2,
      question: "1900년 10월 25일 대한제국 고종 황제가 발령한 법령으로, 울릉도를 '울도군'으로 격상하고 법적으로 독도를 명확하게 근대 행정 직할 관제에 넣은 기념비적 공식 법안은 무엇입니까?",
      options: ["조선왕조 울릉도 개척령", "대한제국 칙령 제41호", "시마네현 고시 제40호", "한일 의정서 공표문"],
      correctAnswer: 1, // 대한제국 칙령 제41호
      explanation: "대한제국 칙령 제41호는 일본의 1905년 무단 영토 편입 결성 시도보다 무려 5년 앞서 독도(석도)를 행정 구역에 완벽히 편입한 대한민국 근대 통치 주권의 대표 문서입니다."
    },
    {
      id: 3,
      question: "1877년 메이지 최고 행정·사법기구인 지배 주체가 '죽도(울릉도) 외 일도(독도)의 건은 자국 영토 수칙과 관계가 없다'고 내림으로써 주권 배제를 전 권력 차원에서 공인한 최고 격식 문서는?",
      options: ["은주시청합기", "돗토리번 답변서", "태정관 지령", "외무성 개제시말"],
      correctAnswer: 2, // 태정관 지령
      explanation: "메이지 최고 행정 기관이었던 '태정관'이 오랜 실사와 영유권 조사를 결산해 독도가 자국 영토선 밖 조선 고유 주권국임을 스스로 인정한 명백한 일본 측 공식 사료입니다."
    },
    {
      id: 4,
      question: "한국전쟁의 복잡한 극심 혼란기를 틈타 일본이 표지목을 무단 배치하며 실력 침투를 획책하자, 6.25 전사 출신 예비 청년의 주도로 목대포를 만들어 결사 격퇴한 이들의 성명은 무엇입니까?",
      options: ["독도의용수비대", "울릉도 조업의병단", "안용복 수호단", "대한해상방위대"],
      correctAnswer: 0, // 독도의용수비대
      explanation: "독도의용수비대는 전쟁의 안보 공백 속에서 열악한 보급과 무목 대포를 설치하고 일본 경찰 순시선 침투를 용맹하게 막아낸 예비 의병 영웅들이며, 현대 해경 인수인계의 든든한 가교 구실을 하였습니다."
    },
    {
      id: 5,
      question: "1785년 일본 실학자 하야시 시헤이가 제작하였으며, 독도와 한반도 본토를 동일한 황색(Yellow)으로 색칠하고 그 옆에 한자로 '조선의 것(朝鮮ノ持)'이라고 기록해 명문화 자백한 고지도는?",
      options: ["개정 일본여지로정전도", "삼국접양지도", "팔도총도", "혼일강리역대국도지도"],
      correctAnswer: 1, // 삼국접양지도
      explanation: "삼국접양지도는 외세의 악질 공작이 묻기 이전, 독도가 명백히 조선 영역권 귀속 지위임을 고백하고 시각 명기하여 학술적으로 폭넓게 입증받는 명가 지도입니다."
    }
  ];

  const handleOptionSelect = (optIndex: number) => {
    if (isAnswered) return;
    setSelectedOpt(optIndex);
  };

  const handleAnswerSubmit = () => {
    if (selectedOpt === null || isAnswered) return;

    if (selectedOpt === questions[currentIdx].correctAnswer) {
      setScore((prev) => prev + 1);
    }
    setIsAnswered(true);
  };

  const handleNext = () => {
    setSelectedOpt(null);
    setIsAnswered(false);

    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const restartQuiz = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm">
      <AnimatePresence mode="wait">
        {!quizFinished ? (
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {/* Header progress */}
            <div className="flex justify-between items-center text-xs font-mono font-bold text-slate-400">
              <span>DOKDO GEOGRAPHY & HISTORY QUIZ</span>
              <span>{currentIdx + 1} / {questions.length}</span>
            </div>

            {/* Slider progress bar */}
            <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-600 transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
              />
            </div>

            {/* Question */}
            <h3 className="font-extrabold text-base md:text-lg text-slate-900 leading-snug">
              {questions[currentIdx].question}
            </h3>

            {/* Options list */}
            <div className="space-y-3">
              {questions[currentIdx].options.map((opt, idx) => {
                const isSelected = selectedOpt === idx;
                const isCorrectAns = idx === questions[currentIdx].correctAnswer;

                let btnStyle = "border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800";
                if (isSelected) {
                  btnStyle = "border-indigo-600 bg-indigo-50/50 text-indigo-900 font-bold";
                }

                if (isAnswered) {
                  if (isCorrectAns) {
                    btnStyle = "border-emerald-500 bg-emerald-50 text-emerald-800 font-bold";
                  } else if (isSelected) {
                    btnStyle = "border-rose-500 bg-rose-50 text-rose-800 font-bold";
                  } else {
                    btnStyle = "border-slate-100 bg-slate-50/30 text-slate-400 pointer-events-none";
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isAnswered}
                    onClick={() => handleOptionSelect(idx)}
                    className={`w-full text-left p-4 rounded-xl border text-xs md:text-sm font-medium transition-all flex items-center justify-between cursor-pointer ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {isAnswered && isCorrectAns && <CheckCircle className="w-4 h-4 text-emerald-600" />}
                    {isAnswered && isSelected && !isCorrectAns && <XCircle className="w-4 h-4 text-rose-600" />}
                  </button>
                );
              })}
            </div>

            {/* Explanatory feedback box */}
            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-xl text-xs leading-relaxed space-y-1 ${
                  selectedOpt === questions[currentIdx].correctAnswer
                    ? "bg-emerald-50 border border-emerald-100 text-emerald-800"
                    : "bg-rose-50 border border-rose-100 text-rose-800"
                }`}
              >
                <div className="font-bold flex items-center gap-1">
                  {selectedOpt === questions[currentIdx].correctAnswer ? (
                    <span>🎉 정답입니다! (해설 확인)</span>
                  ) : (
                    <span>⚠️ 아쉽습니다. 오답입니다. (정답 해설 확인)</span>
                  )}
                </div>
                <p>{questions[currentIdx].explanation}</p>
              </motion.div>
            )}

            {/* Bottom Actions button */}
            <div className="flex justify-end pt-2">
              {!isAnswered ? (
                <button
                  disabled={selectedOpt === null}
                  onClick={handleAnswerSubmit}
                  className={`px-5 py-2.5 rounded-xl font-bold text-xs shadow-xs cursor-pointer ${
                    selectedOpt === null
                      ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                      : "bg-indigo-600 hover:bg-indigo-700 text-white"
                  }`}
                >
                  제출하기
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs rounded-xl flex items-center gap-1.5 cursor-pointer"
                >
                  {currentIdx + 1 < questions.length ? "다음 문제" : "결과 확인"}
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-6 py-6"
          >
            <div className="flex justify-center">
              <div className="p-4 rounded-full bg-indigo-50 text-indigo-600 animate-bounce">
                <Award className="w-12 h-12" />
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl md:text-2xl font-extrabold text-slate-950">독도 주권 배움 평가 고사 종결!</h3>
              <p className="text-xs text-slate-500">배운 역사적 근거를 바탕으로 퀴즈를 모두 완수하셨습니다.</p>
            </div>

            {/* Score box */}
            <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl max-w-sm mx-auto space-y-2">
              <div className="text-[10px] font-bold text-indigo-700 font-mono tracking-widest uppercase">My Total Score</div>
              <div className="text-4xl font-extrabold text-slate-900 flex items-center justify-center gap-1">
                <span>{score}</span>
                <span className="text-slate-400 text-lg">/</span>
                <span className="text-slate-400 text-lg">{questions.length}</span>
                <span className="text-xs ml-2 bg-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-full">
                  {score === questions.length ? "만점 우등생" : score >= 3 ? "양호한 성취도" : "다시 공부해 보기"}
                </span>
              </div>
              <p className="text-[10px] text-slate-500 pt-1 leading-normal">
                {score === questions.length 
                  ? "훌륭합니다! 한일 고문서 및 지리 이론을 빈틈없이 완주하셨습니다."
                  : "다시 한 번 지리지 사료와 현대 조약문을 꼼꼼히 복습해 보세요!"}
              </p>
            </div>

            {/* Stars row award */}
            <div className="flex justify-center gap-1 text-amber-500">
              {Array.from({ length: questions.length }).map((_, idx) => (
                <Star
                  key={idx}
                  className={`w-5 h-5 ${idx < score ? "fill-amber-500" : "text-slate-200"}`}
                />
              ))}
            </div>

            <button
              onClick={restartQuiz}
              className="px-6 py-3 bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs shadow-md rounded-xl transition-all cursor-pointer flex items-center gap-2 mx-auto"
            >
              <RefreshCw className="w-4 h-4" />
              퀴즈 다시 대외 도전하기
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
