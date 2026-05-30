/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Compass, 
  BookOpen, 
  Award, 
  FileText, 
  Home, 
  HelpCircle, 
  GraduationCap, 
  CheckCircle,
  Menu,
  X,
  User,
  Clock,
  Sparkles,
  RefreshCw,
  Clipboard,
  FileSignature
} from "lucide-react";

import Intro from "./components/Intro";
import Lesson1 from "./components/Lesson1";
import Lesson2 from "./components/Lesson2";
import Lesson3 from "./components/Lesson3";
import Lesson4 from "./components/Lesson4";
import Quiz from "./components/Quiz";

export default function App() {
  const [activeTab, setActiveTab] = useState<number>(0); // 0=Home, 1=Lesson1, 2=Lesson2, 3=Lesson3, 4=Lesson4, 5=Quiz
  const [completedLessons, setCompletedLessons] = useState<Record<number, boolean>>({
    1: false,
    2: false,
    3: false,
    4: false,
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // States for AI Reflection Modal (Global)
  const [isReflectionModalOpen, setIsReflectionModalOpen] = useState(false);
  const [keywords, setKeywords] = useState("");
  const [generatedText, setGeneratedText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState("");
  const [copiedNotification, setCopiedNotification] = useState(false);
  const [appliedNotification, setAppliedNotification] = useState<"activity" | "discuss3" | "">("");

  const recommendedKeywords = [
    "태정관 지령",
    "세종실록지리지",
    "동해 평화의 섬",
    "한일 양국 청소년",
    "미래지향적 공존",
    "지리적 관측 근거",
    "역사적 진실"
  ];

  const handleAddTag = (tag: string) => {
    if (keywords.trim()) {
      const currentTags = keywords.split(",").map(t => t.trim());
      if (!currentTags.includes(tag)) {
        setKeywords(prev => `${prev.trim()}, ${tag}`);
      }
    } else {
      setKeywords(tag);
    }
  };

  const handleGenerateReflection = async () => {
    if (!keywords.trim()) {
      setErrorText("소감문 작성을 위한 키워드를 입력해 주세요.");
      return;
    }
    setIsLoading(true);
    setErrorText("");
    setGeneratedText("");

    try {
      const response = await fetch("/api/generate-reflection", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          keywords,
          courseTitle: "독도 주권 교육 종합 플랫폼",
        }),
      });

      const resData = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(resData.error || "서버 소감문 생성에 실패했습니다. 잠시 후 다시 시도해 주세요.");
      }

      if (resData.text) {
        setGeneratedText(resData.text);
      } else {
        throw new Error("서버로부터 올바른 소감문을 전달받지 못했습니다.");
      }
    } catch (err: any) {
      console.error(err);
      setErrorText(err.message || "오류가 발생했습니다. 네트워크 연결을 확인해 주세요.");
    } finally {
      setIsLoading(false);
    }
  };

  const applyToMainText = () => {
    try {
      const saved = localStorage.getItem("dokdo_activity_report");
      let data = {
        teamNames: "",
        lessonTitle: "",
        coText: "",
        debateAnswers: ["", "", ""],
      };
      if (saved) {
        data = JSON.parse(saved);
      }
      data.coText = generatedText;
      localStorage.setItem("dokdo_activity_report", JSON.stringify(data));
      window.dispatchEvent(new Event("dokdo_activity_report_changed"));
      
      setAppliedNotification("activity");
      setTimeout(() => setAppliedNotification(""), 3000);
      
      // Navigate to Action report
      setActiveTab(4);
    } catch (e) {
      console.error(e);
    }
  };

  const applyToDiscussion3 = () => {
    try {
      const saved = localStorage.getItem("dokdo_activity_report");
      let data = {
        teamNames: "",
        lessonTitle: "",
        coText: "",
        debateAnswers: ["", "", ""],
      };
      if (saved) {
        data = JSON.parse(saved);
      }
      data.debateAnswers[2] = generatedText;
      localStorage.setItem("dokdo_activity_report", JSON.stringify(data));
      window.dispatchEvent(new Event("dokdo_activity_report_changed"));
      
      setAppliedNotification("discuss3");
      setTimeout(() => setAppliedNotification(""), 3000);
      
      // Navigate to Action report
      setActiveTab(4);
    } catch (e) {
      console.error(e);
    }
  };

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(generatedText);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2000);
  };

  // Mark lesson completed
  const handleMarkComplete = (lessonId: number) => {
    setCompletedLessons(prev => ({ ...prev, [lessonId]: true }));
  };

  const navItems = [
    { id: 0, label: "홈", icon: Home },
    { id: 1, label: "1차시 지리", icon: Compass },
    { id: 2, label: "2차시 사료", icon: BookOpen },
    { id: 3, label: "3차시 갈등", icon: Award },
    { id: 4, label: "4차시 활동지", icon: FileText },
    { id: 5, label: "평가 단판 퀴즈", icon: HelpCircle },
  ];

  const totalSteps = 4;
  const completedCount = Object.values(completedLessons).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / totalSteps) * 100);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-indigo-600 selection:text-white flex flex-col">
      {/* Top Banner Navigation */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-2xs">
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setActiveTab(0)}>
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600 text-white">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-sm text-slate-900 leading-tight">독도 주권 교육 종합 플랫폼</h1>
              <p className="text-[10px] text-slate-500 font-medium">History & Geography Interactive Academy</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    // if moving away from lesson, optionally prompt or auto-save
                  }}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                  {item.id >= 1 && item.id <= 4 && completedLessons[item.id] && (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Global AI Helper Button */}
          <button
            onClick={() => setIsReflectionModalOpen(true)}
            className="hidden md:flex items-center gap-1.5 px-3 py-2 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white rounded-lg text-xs font-bold transition-all cursor-pointer shadow-xs border border-indigo-700/60"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-100 animate-pulse" />
            <span>AI 소감 작성</span>
          </button>

          {/* User Profile Info Badge (Anti-slop humble metadata) */}
          <div className="hidden lg:flex items-center gap-3.5 text-[11px] text-slate-500 font-mono border-l border-slate-200 pl-4">
            <div className="flex items-center gap-1.5 tooltip" title="수강생 계정">
              <User className="w-3.5 h-3.5 text-slate-400" />
              <span>2026s008@eonyang.hs.kr</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>2026-05-30</span>
            </div>
          </div>

          {/* Mobile menu trigger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Progress Status Bar (Only active when in learning stages) */}
      {activeTab > 0 && (
        <div className="bg-white border-b border-slate-100 py-2.5">
          <div className="max-w-6xl mx-auto px-4 md:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            {/* Steps completion tag */}
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-800">나의 배움 진도 정보:</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((step) => (
                  <span
                    key={step} 
                    onClick={() => setActiveTab(step)}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold border transition-all cursor-pointer ${
                      activeTab === step
                        ? "bg-indigo-600 border-indigo-600 text-white"
                        : completedLessons[step]
                          ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                          : "bg-slate-50 border-slate-200 text-slate-400"
                    }`}
                  >
                    0{step}차시 {completedLessons[step] ? "완료" : "대기"}
                  </span>
                ))}
              </div>
            </div>

            {/* Achievement dynamic checklist */}
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <div className="flex items-center gap-1.5 font-bold text-slate-700">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>성취율: <span className="text-indigo-600 font-mono">{progressPercent}%</span></span>
              </div>
              <div className="w-24 bg-slate-100 h-2 rounded-full overflow-hidden shrink-0">
                <div 
                  className="h-full bg-emerald-500 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {activeTab <= 4 && !completedLessons[activeTab] && (
                <button
                  onClick={() => handleMarkComplete(activeTab)}
                  className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 font-bold font-sans text-white text-[10px] rounded-md transition-colors cursor-pointer"
                >
                  수강 완료 체크!
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer Navigation overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-200 absolute top-16 left-0 right-0 z-40 shadow-lg overflow-hidden"
          >
            <div className="p-4 space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-2.5 w-full p-2.5 rounded-lg text-xs font-bold transition-all text-left cursor-pointer ${
                      isActive
                        ? "bg-indigo-600 text-white"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsReflectionModalOpen(true);
                }}
                className="flex items-center gap-2.5 w-full p-2.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 hover:text-indigo-800 rounded-lg text-xs font-bold transition-all text-left cursor-pointer border border-indigo-200/50"
              >
                <Sparkles className="w-4 h-4 text-indigo-600 animate-pulse" />
                <span>AI 소감 작성기</span>
              </button>

              <div className="pt-4 border-t border-slate-100 text-[10px] text-slate-400 space-y-1 font-mono">
                <p>🙋‍♂️ 학생: 2026s008@eonyang.hs.kr</p>
                <p>📅 현재시각: 2026-05-30T01:49:11Z</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 md:px-6 py-8 md:py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 0 && <Intro onStart={(lessonId) => setActiveTab(lessonId)} />}
            {activeTab === 1 && <Lesson1 />}
            {activeTab === 2 && <Lesson2 />}
            {activeTab === 3 && <Lesson3 />}
            {activeTab === 4 && <Lesson4 openReflectionModal={() => setIsReflectionModalOpen(true)} />}
            {activeTab === 5 && <Quiz />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Footer (Anti-slop clean state) */}
      <footer className="bg-white border-t border-slate-200 py-8 text-center text-xs text-slate-400 space-y-1.5 mt-auto">
        <p className="font-semibold text-slate-500">대한민국 역사·지리 평화교육위원회 [중·고등용 역사 및 지리 융합 수업 보조 교재]</p>
        <p>본 플랫폼은 독도에 대한 지질·지리적 특징 및 국내외 1차 역사 규명 사료 교차 성찰을 가르치기 위해 제공됩니다.</p>
        <p className="font-mono text-[10px]">EONYANG HIGH SCHOOL - GYEONGSANGBUKDO METROPOLITAN EDUCATION SERVICES</p>
      </footer>

      {/* Global AI 소감문 작성 모달 및 팝업 */}
      <AnimatePresence>
        {isReflectionModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white w-full max-w-xl rounded-2xl border border-slate-100 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Header */}
              <div className="p-4 md:p-5 border-b border-slate-100 flex justify-between items-center bg-indigo-50/50">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-indigo-600 text-white rounded-lg">
                    <Sparkles className="w-4 h-4 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-slate-900">AI 독도 소감문 자동 작성 및 브레인스톰</h3>
                    <p className="text-[10px] text-indigo-700 font-medium font-sans">핵심 키워드를 조합하여 논리적이고 우아한 소감문을 작성합니다.</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsReflectionModalOpen(false);
                    setKeywords("");
                    setGeneratedText("");
                    setErrorText("");
                  }}
                  className="p-1.5 hover:bg-slate-200/60 rounded-xl transition-colors cursor-pointer text-slate-500 hover:text-slate-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Content */}
              <div className="p-5 md:p-6 space-y-4 overflow-y-auto flex-1 text-slate-800">
                {/* Guide Text */}
                <div className="text-xs text-slate-600 bg-slate-50 border border-slate-150 p-3.5 rounded-xl space-y-1">
                  <p className="font-semibold text-slate-800 flex items-center gap-1">💡 작성 가이드</p>
                  <p className="leading-relaxed">
                    독도 학습을 통해 배운 주요 사실들이나 감상을 단어나 문장(쉼표로 구분)으로 입력해 주세요. 하단의 추천 태그를 클릭하면 편리하게 추가됩니다!
                  </p>
                </div>

                {/* Input Field */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 block">✏️ 생각 키워드 입력</label>
                  <input
                    type="text"
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                    placeholder="예: 태정관 지령, 세종실록지리지, 영토 주권, 평화와 상생, 청소년 미래 교류"
                    className="w-full text-xs p-3 border border-slate-200 rounded-xl focus:outline-hidden bg-white shadow-inner"
                  />
                </div>

                {/* Recommended Tags */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">추천 학습 키워드 (클릭하여 추가)</span>
                  <div className="flex flex-wrap gap-1.5">
                    {recommendedKeywords.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => handleAddTag(tag)}
                        className="px-2.5 py-1 text-[11px] bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 font-bold border border-slate-200/40 hover:border-indigo-100 rounded-lg transition-all cursor-pointer"
                      >
                        +# {tag}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Generate Button */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleGenerateReflection}
                    disabled={isLoading || !keywords.trim()}
                    className={`w-full py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs ${
                      isLoading || !keywords.trim()
                        ? "bg-slate-100 text-slate-400 border border-slate-200/50 cursor-not-allowed"
                        : "bg-indigo-600 border border-indigo-700 hover:bg-indigo-700 text-white"
                    }`}
                  >
                    {isLoading ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>AI가 명품 소감문을 작성하는 중...</span>
                      </>
                    ) : (
                      <>
                        <FileSignature className="w-4 h-4" />
                        <span>우아하고 이성적인 소감문 생성하기</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Error Text */}
                {errorText && (
                  <div className="text-xs bg-rose-50 border border-rose-200 p-3.5 rounded-xl space-y-1.5">
                    <p className="font-bold text-rose-600 flex items-center gap-1">⚠️ 오류가 발생했습니다</p>
                    <p className="text-[11px] text-rose-700 leading-relaxed font-sans pre-line">{errorText}</p>
                  </div>
                )}

                {/* Generated Text Frame */}
                {generatedText && (
                  <div className="space-y-2.5 pt-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-700 block">✨ AI가 추천하는 완성형 소감 원고</span>
                      <button
                        type="button"
                        onClick={handleCopyToClipboard}
                        className="flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-indigo-600 transition-colors"
                      >
                        <Clipboard className="w-3.5 h-3.5" />
                        <span>{copiedNotification ? "복사 완료!" : "클립보드 복사"}</span>
                      </button>
                    </div>
                    <div className="p-4 bg-indigo-50/30 border border-indigo-100/50 rounded-xl leading-relaxed text-xs text-slate-800 font-serif whitespace-pre-wrap shadow-xs relative">
                      {generatedText}
                    </div>

                    <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl">
                      <p className="text-[10px] text-amber-800 font-bold leading-normal">
                        💡 아래 두 가지 반영 옵션 중 하나를 선택하면 4차시 활동지의 내용이 자동으로 사전 채워지고 진독 상태가 연동됩니다.
                      </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-2 pb-1">
                      <button
                        type="button"
                        onClick={applyToMainText}
                        className="py-2.5 px-3 bg-slate-900 hover:bg-slate-950 text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1 cursor-pointer"
                      >
                        📖 공동집필 본문에 바로 넣기 {appliedNotification === "activity" && "✓"}
                      </button>
                      <button
                        type="button"
                        onClick={applyToDiscussion3}
                        className="py-2.5 px-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1 cursor-pointer"
                      >
                        💬 주관식 3번(교류 필요성)에 넣기 {appliedNotification === "discuss3" && "✓"}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="p-3 bg-slate-50 border-t border-slate-100 text-center text-[10px] text-slate-400 font-mono">
                POWERED BY GEMINI 3.5 FLASH • FACT-ORIENTED REFLECTIONS
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

