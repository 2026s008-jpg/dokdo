import React from "react";
import { motion } from "motion/react";
import { BookOpen, Compass, Award, FileText, ChevronRight } from "lucide-react";

interface IntroProps {
  onStart: (lessonId: number) => void;
}

export default function Intro({ onStart }: IntroProps) {
  const courses = [
    {
      id: 1,
      title: "1차시: 지리적 특성과 영역의 이해",
      desc: "위도와 경도, 주변 도서(울릉도, 오키섬)와의 거리 측정 및 '육안 관측 가능성'이 지닌 지리적·역사적 의의를 탐구합니다.",
      icon: Compass,
      color: "from-blue-500/20 to-cyan-500/10 border-blue-200 text-blue-700",
      iconClass: "bg-blue-100 text-blue-600",
    },
    {
      id: 2,
      title: "2차시: 사료와 지도로 규명하는 역사적 권원",
      desc: "세종실록지리지, 대한제국 칙령부터 일본의 은주시청합기, 태정관 지령까지 한·일 고문서 및 고지도를 과학적으로 교차 대조합니다.",
      icon: BookOpen,
      color: "from-emerald-500/20 to-teal-500/10 border-emerald-200 text-emerald-700",
      iconClass: "bg-emerald-100 text-emerald-600",
    },
    {
      id: 3,
      title: "3차시: 현대 독도 갈등의 전개와 평화적 상생",
      desc: "샌프란시스코 강화조약의 공백, 평화선 선포, 신한일어업협정 및 독도의용수비대의 헌신에 대한 객관적 사실을 정리합니다.",
      icon: Award,
      color: "from-indigo-500/20 to-purple-500/10 border-indigo-200 text-indigo-700",
      iconClass: "bg-indigo-100 text-indigo-600",
    },
    {
      id: 4,
      title: "4차시: 종합 활동지 & 배움 장터",
      desc: "배운 역사적 근거를 바탕으로 나만의 '한·일 평화 공동 교과서'를 서치하고 집필하며, 토론·성찰 질문에 답하는 실습 마당입니다.",
      icon: FileText,
      color: "from-amber-500/20 to-orange-500/10 border-amber-200 text-amber-700",
      iconClass: "bg-amber-100 text-amber-600",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      {/* Hero Visual Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 to-indigo-950 p-8 md:p-12 text-white shadow-2xl border border-slate-800"
      >
        {/* Abstract Dokdo Waves Background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute -bottom-10 -left-10 w-96 h-96 rounded-full bg-cyan-400 blur-3xl animate-pulse"></div>
          <div className="absolute -top-10 -right-10 w-96 h-96 rounded-full bg-indigo-500 blur-3xl animate-pulse delay-75"></div>
        </div>

        <div className="relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold tracking-wider text-cyan-300 border border-white/10 uppercase">
            History & Geography Fusion Lesson
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
            독도 영토 주권 교육<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-300">
              종합 교재 & 학습 플랫폼
            </span>
          </h1>
          <p className="text-base md:text-lg text-slate-300 max-w-2xl font-light leading-relaxed">
            감정적 대응을 넘어 명확한 <span className="text-white font-medium">역사적 고문서</span>,{" "}
            <span className="text-white font-medium">법적 조약문</span>,{" "}
            <span className="text-white font-medium">고지도</span>의 다차원적 분석을 바탕으로 
            동아시아 평화 공동체로서의 합리적인 비판적 사고력을 길러봅니다.
          </p>

          <div className="pt-4 flex flex-wrap gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onStart(1)}
              className="px-6 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl font-bold text-white shadow-lg shadow-blue-500/20 hover:shadow-cyan-400/30 transition-all flex items-center gap-2 cursor-pointer"
            >
              학습 시작하기
              <ChevronRight className="w-5 h-5" />
            </motion.button>
            <a
              href="#course-list"
              className="px-6 py-3.5 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl font-semibold text-slate-200 transition-all"
            >
              교육 과정 살펴보기
            </a>
          </div>
        </div>
      </motion.div>

      {/* Overview Block */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="grid md:grid-cols-3 gap-6"
      >
        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 text-slate-800 space-y-2">
          <div className="text-sm font-semibold text-indigo-600">교육 목적</div>
          <p className="text-xs text-slate-600 leading-relaxed">
            한·일 양국의 역사 자료 교차 분석 및 실증적 지리 자료 해석력을 기르고 평화적 상생 시각을 배양합니다.
          </p>
        </div>
        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 text-slate-800 space-y-2">
          <div className="text-sm font-semibold text-indigo-600">학습 대상</div>
          <p className="text-xs text-slate-600 leading-relaxed">
            중·고등학생용 역사 및 지리 융합 과정 보조 자료이며, 일반 성인 및 외국인 교육용으로도 추천됩니다.
          </p>
        </div>
        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 text-slate-800 space-y-2">
          <div className="text-sm font-semibold text-indigo-600">주요 특징</div>
          <p className="text-xs text-slate-600 leading-relaxed">
            고지도/사료 대조 시뮬레이션, 학습 이해도 평가 퀴즈 및 한일 공동 교과서 서술 워크시트를 완비합니다.
          </p>
        </div>
      </motion.div>

      {/* Course List & Exploration Block */}
      <div id="course-list" className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">수업 구성 단계</h2>
          <p className="text-sm text-slate-500">지리학에서 역사사료, 그리고 직접 써보는 공감 실천 활동까지 연계됩니다.</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {courses.map((course, idx) => {
            const Icon = course.icon;
            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * idx }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                onClick={() => onStart(course.id)}
                className={`p-6 rounded-2xl border bg-gradient-to-b ${course.color} cursor-pointer hover:shadow-md transition-all flex flex-col justify-between h-56 group`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className={`p-2.5 rounded-lg ${course.iconClass}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-semibold tracking-wider text-slate-400 group-hover:text-slate-600 transition-colors">
                      STAGE 0{course.id}
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-slate-900 group-hover:text-slate-950 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {course.desc}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 group-hover:translate-x-1 transition-transform self-end pt-2">
                  이동하기
                  <ChevronRight className="w-4 h-4" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Footer Info */}
      <div className="border-t border-slate-100 pt-8 text-center space-y-2 text-xs text-slate-400">
        <p>대한민국 역사·지리 평화교육위원회 [중·고등용 역사 및 지리 융합 수업 보조 자료]</p>
        <p>Copyright © 2026 대한민국 역사·지리 평화교육위원회. All Rights Reserved.</p>
      </div>
    </div>
  );
}
