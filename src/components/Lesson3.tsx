import React, { useState } from "react";
import { motion } from "motion/react";
import { AlertTriangle, ShieldCheck, HelpCircle, Flame, Droplets, Info } from "lucide-react";

export default function Lesson3() {
  const [activeStory, setActiveStory] = useState<"scapin" | "sanfrancisco" | "rhee" | "volunteer">("scapin");

  const storyDetails = {
    scapin: {
      title: "연합국최고사령관 지령 (SCAPIN) 제677호",
      date: "1946년 1월 29일 공포",
      desc: "제2차 세계대전의 전후 영토 처리를 조율하기 위해 연합국 최고사령부가 일본 군국주의 항복문서 집행을 위해 공표한 지침입니다. 일본의 주권 행사 범위를 규정하면서, “울릉도, 제주도, 그리고 독도(Liancourt Rocks)”를 일본 영역에서 제외하여 명확하게 한국 영토로 규정해 반환 처리하였습니다.",
      impact: "국제 사회가 2차 대전 종식 직후 독도를 자국의 행정선에서 전면 분리해 대한민국 영역으로 선언한 확고한 법적 근거입니다.",
      icon: ShieldCheck,
      color: "text-emerald-500 bg-emerald-50 border-emerald-200"
    },
    sanfrancisco: {
      title: "샌프란시스코 강화조약과 명시적 조약문의 공백",
      date: "1951년 9월 8일 체결",
      desc: "제2차 세계대전을 종결하는 연합국과 일본 간의 평화 조약입니다. 수차례에 걸친 초안에는 일본이 포기해야 할 영토에 독도가 명시되어 있었으나, 일본 정부의 대미 외교 로비 공작으로 최종 조약문 제2조 (a)항에는 “일본은 한국의 독립을 인정하고 제주도, 거문도, 울릉도를 포함한 한국에 대한 모든 권리를 포기한다”로 규정되며 ‘독도’란 단어 자체는 물리적으로 누락되었습니다.",
      impact: "일본은 이 명문상 누락을 빌미로 오늘날까지 독도를 ‘귀속 미정 수역’으로 분쟁 지역화하는 왜곡 주장을 펼치는 역사적 균열로 악용합니다.",
      icon: AlertTriangle,
      color: "text-rose-500 bg-rose-50 border-rose-200"
    },
    rhee: {
      title: "이승만 평화선 선포와 해양 방어 체계",
      date: "1952년 1월 선포",
      desc: "샌프란시스코 평화조약 발효 직전, 대한민국 이승만 대통령은 한반도 인근 수산자원과 주권 수호를 위해 ‘인접 해양 주권 선포’를 감행하고 동해 해상에 대한민국 평화선(Rhee Line)을 설정했습니다. 평화선 내에 독도를 당당하게 포함하여 침범 및 약탈 행위를 단속하고, 해경을 파견해 지위를 단단하게 수호했습니다.",
      impact: "해외 무단 조업선과 자원 침탈 목적의 순시선을 효과적으로 나포 및 엄벌하여 해양 수호의 실질적 선을 구축했습니다.",
      icon: Flame,
      color: "text-amber-500 bg-amber-50 border-amber-200"
    },
    volunteer: {
      title: "독도의용수비대의 결성과 눈물의 결사 수호",
      date: "1953년 ~ 1956년 수호 활동",
      desc: "한국전쟁의 극심한 혼란기를 틈타 일본이 순시선과 무단 영토 표지판을 독도에 배치하는 등 침투를 본격화하자, 6.25 전사 출신인 홍순칠을 필두로 울릉도 전역 군인들이 자발적 의병 국격 조직인 ‘독도의용수비대’를 결성했습니다. 이들은 가짜 나무 대포(목포)를 만들고 열악한 보급 상태에서 독자적인 전투를 벌여 무장 침입을 성공적으로 차단했습니다.",
      impact: "위기의 역사적 순간에 국가 정규군이 닿지 못하는 영토 주권을 평범한 주민과 예비 영웅들이 영혼으로 수호한 대표적 유산입니다.",
      icon: Droplets,
      color: "text-sky-500 bg-sky-50 border-sky-200"
    }
  };

  const currentStory = storyDetails[activeStory];
  const StoryIcon = currentStory.icon;

  return (
    <div className="space-y-12">
      {/*stage title*/}
      <div className="border-b border-slate-100 pb-5">
        <span className="text-xs font-mono font-bold text-indigo-600 uppercase tracking-wider">STAGE 03</span>
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-950 mt-1">
          현대 독도 갈등의 전개와 평화적 상생 방안
        </h2>
        <p className="text-sm text-slate-500 mt-2">
          현대 독도 미결 문제의 발단은 제2차 세계대전을 종식하는 과정에서 발생한 전후 국경 협약 문서화의 공백, 그리고 배타적 경제수역(EEZ)의 출현이 겹친 복합적인 쟁점에 기인합니다.
        </p>
      </div>

      {/* Historical Story Interactive Tabs */}
      <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs space-y-6">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600">
            <Info className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-lg text-slate-900">현대 주권사의 4가지 분기점</h3>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">
          국제 정세가 격하게 요동치던 현대사 속에서, 우리 민족과 국가는 독도의 관할권을 방어하기 위해 부단한 외교적 공세와 실질적 국토 방어를 병행해 왔습니다. 각 사건을 클릭해 보세요.
        </p>

        {/* Tab Selection grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {(Object.keys(storyDetails) as Array<keyof typeof storyDetails>).map((storyKey) => {
            const StoryTabIcon = storyDetails[storyKey].icon;
            return (
              <button
                key={storyKey}
                onClick={() => setActiveStory(storyKey)}
                className={`p-4 rounded-xl border text-left flex flex-col justify-between h-28 cursor-pointer transition-all ${
                  activeStory === storyKey
                    ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                    : "bg-slate-50 border-slate-100 text-slate-700 hover:bg-slate-100"
                }`}
              >
                <StoryTabIcon className={`w-5 h-5 ${activeStory === storyKey ? "text-cyan-400" : "text-slate-400"}`} />
                <span className="text-xs font-bold leading-tight line-clamp-2">
                  {storyDetails[storyKey].title.split("와 ")[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Story content viewport */}
        <motion.div
          key={activeStory}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className={`border rounded-2xl p-6 space-y-4 bg-gradient-to-br from-white to-slate-50 shadow-xs`}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <div className={`p-1.5 rounded-lg border ${currentStory.color}`}>
                <StoryIcon className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-base text-slate-950">
                {currentStory.title}
              </h4>
            </div>
            <span className="text-xs font-mono font-bold text-slate-400 bg-slate-100 px-2.5 py-0.5 rounded-full">
              {currentStory.date}
            </span>
          </div>

          <div className="space-y-4">
            <p className="text-xs md:text-sm text-slate-700 leading-relaxed font-normal">
              {currentStory.desc}
            </p>

            <div className="p-4 bg-white border border-slate-100 rounded-xl space-y-1">
              <h5 className="text-xs font-bold text-slate-950 flex items-center gap-1">
                <span>⚡ 현대적 의의와 성찰:</span>
              </h5>
              <p className="text-xs text-slate-600 leading-relaxed">
                {currentStory.impact}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Fishery Agreement of 1998 & Rising Conflicts */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Fishery Agreement Box */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-orange-50 text-orange-600">
              <HelpCircle className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-slate-900">신한일어업협정(1998년)의 명암</h3>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            1994년 유엔해양법협정(UNCLOS)이 발효되면서, 양국의 영해 바깥쪽 200해리 배타적 경제수역이 서로 겹치는 현상에 직면했습니다.
          </p>

          <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-2">
            <div className="text-xs font-bold text-slate-800 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-orange-500"></span>
              수역 획정 문제의 봉합: '중간수역'
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              독도가 영토 기점이 아닌 중간 등대 기점으로 협의되며, 영유권 기산점에서 빠져 '중간수역' 내에 위치해 국내적 여론과 주권 훼손 우려가 극심히 거론되는 정치적 마찰을 빚었습니다.
            </p>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed">
            * 그러나 한일 영토 분쟁과 어업 획정 조약은 국제 공법상 완전 별개이며, 독도는 여전히 대한민국 영해를 형성하는 독립 행정권의 기점으로 공고히 유지되고 있습니다.
          </p>
        </div>

        {/* TextBook Distortion and Peace reconciliation */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-rose-50 text-rose-600">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-slate-900">일본 시마네현 조례와 미래 왜곡</h3>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            해양 영역 분쟁에서 밀리기 시작한 일본은 국내 보수 성향 주민의 표심을 얻기 위해 2005년 시마네현 조례로 소위 <strong>‘다케시마의 날(2월 22일)’</strong>을 제정하고 분쟁을 극대화했습니다.
          </p>

          <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-2">
            <div className="text-xs font-bold text-slate-800 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-rose-500"></span>
              교과서 왜곡과 미래 청소년 세대 갈등
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              일본 정부는 청소년 문명 학습 길잡이인 ‘학습지도요령’을 개정하여 일반 교과서들에 “한국이 독도를 불법으로 독점 점거하고 있다”는 적대적 왜곡 논리를 기입케 해 동아시아 미래 세대 간 갈등을 정략적으로 심화시키고 있습니다.
            </p>
          </div>

          <p className="text-[11px] text-emerald-600 font-bold bg-emerald-50 px-3 py-2 rounded-lg leading-relaxed">
            🤝 <strong>평화적 상생의 길:</strong> 무조건적인 극단적 감정 보복보다는, 역사적 사료의 사실성을 국제 사회에 객관적이고 정확하게 어필하고 '한일 평화 공동 역사 교과서' 집필과 같은 상호 교류를 통해 이성적으로 해결해야 합니다.
          </p>
        </div>
      </div>
    </div>
  );
}
