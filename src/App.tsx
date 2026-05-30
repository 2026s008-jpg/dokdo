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
  Clock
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
            {activeTab === 4 && <Lesson4 />}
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
    </div>
  );
}

