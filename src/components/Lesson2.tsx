import React, { useState } from "react";
import { motion } from "motion/react";
import { Calendar, FileText, MapIcon, Compass, ArrowRight, Shield, Globe } from "lucide-react";

export default function Lesson2() {
  const [sourceNation, setSourceNation] = useState<"korea" | "japan">("korea");
  const [activeDocIndex, setActiveDocIndex] = useState<number>(0);
  const [activeMapIndex, setActiveMapIndex] = useState<number>(0);

  // 1차 고문서 데이터
  const koreanDocs = [
    {
      title: "세종실록지리지 (1454년)",
      context: "강원도 삼척도호부 울진현 조",
      translation: "“우산(于山, 독도)과 무릉(武陵, 울릉도) 두 섬이 현의 정동쪽 바다에 있다. 두 섬이 서로 거리가 멀지 않아 날씨가 맑으면 바라볼 수 있다.”",
      point: "독도의 물리적 특성인 '육안 관측성'을 정확히 명시하여 지리적인 인지를 증명했습니다."
    },
    {
      title: "신증동국여지승람 (1531년)",
      context: "우산도와 울릉도의 수록",
      translation: "울진현 조에 우산도와 울릉도가 동해 해역에 존재하는 독립된 두 개의 섬임을 명확히 서술하고 팔도총도라는 공인 지도에 수록하였습니다.",
      point: "양국 기록 중 가장 원초적이고 일관된 국경 수호 기록을 법제화한 관찬 지리지입니다."
    },
    {
      title: "만기요람 군정편 (1808년)",
      context: "여지지 인용 및 사료 확보",
      translation: "“여지지에 이르기를, 울릉과 우산은 모두 우산국의 땅인데, 우산은 왜인(일본인)들이 말하는 송도(松島)다.”",
      point: "일본의 관칭(송도)과 조선의 영유(우산)가 완벽히 동일한 실체임을 조선 왕조가 정확하게 파악하고 있었다는 결정적 증거입니다."
    },
    {
      title: "대한제국 칙령 제41호 (1900년 10월 25일)",
      context: "근대적 행정 관할 개편 법령",
      translation: "고종 황제는 법령을 통해 울릉도를 '울도군'으로 승격하고, 석도(石島, 독도)를 관할 구역으로 확고하게 법제화하였습니다.",
      point: "일본의 1905년 무단 영토 편입 시도보다 무려 5년이나 앞서 국제법적으로 독도를 국가 근대 행정망에 편입했음을 증명합니다."
    }
  ];

  const japaneseDocs = [
    {
      title: "은주시청합기 (1667년)",
      context: "사이토 호센의 오키섬 순찰 보고서",
      translation: "“오키섬을 일본의 서북쪽 한계로 삼고, 죽도(울릉도)와 송도(독도)는 고려(조선)의 영토로 본다.”",
      point: "일본 사서 중 최초로 독도를 명기한 공식 보고서로, 자국의 서북 국경선을 오키섬으로 한정하여 독도를 영토에서 배제했습니다."
    },
    {
      title: "조선국 교제시말 내탐서 (1870년)",
      context: "메이지 외무성 관리들의 비밀 보고서",
      translation: "“죽도(울릉도)와 송도(독도)가 조선 영역으로 귀속된 전말을 조사하여 보고합니다.”",
      point: "메이지 정부 출범 직후, 고위 외교관들이 메이지 정권에 독도를 조선의 고유 영토로 정당하게 보고했음을 보여주는 주권 고백서입니다."
    },
    {
      title: "태정관 지령 (1877년)",
      context: "메이지 최고사법·행정기관의 공식 문서",
      translation: "“내무성에서 서면 질의한 울릉도 외 일도(一島, 독도)의 건은 본방(일본)과 관계가 없음을 명심하여 집행할 것.”",
      point: "메이지 정권 최고의 의사결정 기구가 조사 끝에 '독도가 일본 영토가 아님'을 전 국가 권력 차원에서 공인하고 공포한 종결적 사료입니다."
    }
  ];

  const selectedDocs = sourceNation === "korea" ? koreanDocs : japaneseDocs;

  // 고지도 데이터
  const oldMaps = [
    {
      title: "팔도총도 (1531년)",
      producer: "조선 왕조 관찬 지도",
      desc: "조선 팔도를 그린 전도이며 동해상에 울릉도와 우산도(독도)를 뚜렷한 두 개 섬으로 시각화하여 국가 행정 및 감시 대상 영토임을 입증합니다.",
      fact: "조선 시대 지리 인식의 높은 정확도를 보여주는 결정적 지도 유산입니다."
    },
    {
      title: "개정 일본여지로정전도 (1779년 초판)",
      producer: "일본 지리학자 나가쿠보 세키스이",
      desc: "일본 최고의 대표적 국가 공인 지도로, 일본 영토는 오키섬까지 화려한 채색을 한 반면 울릉도와 독도는 투명하게 무색으로 남겨두었습니다.",
      fact: "국경 밖 영토(타국 영토)로 자연스럽게 취급하고 있었음을 회화적으로 완벽히 보여줍니다."
    },
    {
      title: "삼국접양지도 (1785년)",
      producer: "일본 실학자 하야시 시헤이",
      desc: "당시 아시아 3국 국경을 과학적 채색으로 엄밀 분류한 지도로, 한반도와 울릉도·독도를 모두 동일한 밝은 황색으로 색칠하고 그 옆에 명시했습니다.",
      fact: "명문화된 한자로 “조선의 것(朝鮮ノ持)”이라고 선명하게 인쇄하여 영유권 귀속을 자백했습니다."
    }
  ];

  // 안용복 사건 타임라인
  const anyongbokTimeline = [
    {
      year: "1693년 (숙종 19년)",
      title: "제1차 도일(渡日)",
      content: "독도에서 침범 조업을 일삼던 일본 어민들에게 납치되어 막부로 압송. 취조 과정에서 울릉도와 독도가 조선 땅임을 대담하게 주장하여 영토 인정을 끌어내는 계기가 됨."
    },
    {
      year: "1695년 12월",
      title: "돗토리번의 공식 고백",
      content: "에도 막부가 돗토리번에 질의하자, 번주가 공식 서한으로 “울릉도(죽도)와 독도(송도)는 돗토리번의 고유 영역이 아닙니다”라고 영토 속박 사실을 부정함."
    },
    {
      year: "1696년 1월",
      title: "에도 막부의 도해 금지령",
      content: "막부는 일본 어민들의 독도·울릉도 방면 항해 및 수역 진입을 전면 엄금하는 '도해 금지(渡海禁止)' 수칙을 선포하고 공식 분쟁을 종결지음."
    },
    {
      year: "1696년 5월",
      title: "제2차 도일(渡日) 외교 교섭",
      content: "안용복은 독도에 다시 침입한 왜인들을 쫓아내고 호키주(돗토리현)로 다시 넘어가 울릉자산양도감세장이라는 정식 완장을 메고 수칙 위반을 단호 격퇴함."
    }
  ];

  return (
    <div className="space-y-12">
      {/* Target Heading */}
      <div className="border-b border-slate-100 pb-5">
        <span className="text-xs font-mono font-bold text-emerald-600 uppercase tracking-wider">STAGE 02</span>
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-950 mt-1">
          사료와 지도로 규명하는 역사적 권원
        </h2>
        <p className="text-sm text-slate-500 mt-2">
          진정한 역사적 실체는 위조할 수 없는 1차 사료(Primary Sources) 기록의 빈틈없는 침투에서 나옵니다. 한·일 간 고문서와 고지도를 투명하게 대조해 봅니다.
        </p>
      </div>

      {/* Docs Compare Block */}
      <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-slate-900">한·일 양국 고문서 교차 분석 레코드</h3>
          </div>

          {/* Tab Selector buttons */}
          <div className="flex gap-1.5 bg-slate-100 p-1 rounded-xl self-start md:self-auto">
            <button
              onClick={() => {
                setSourceNation("korea");
                setActiveDocIndex(0);
              }}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                sourceNation === "korea"
                  ? "bg-white text-emerald-700 shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              대한민국 고문서
            </button>
            <button
              onClick={() => {
                setSourceNation("japan");
                setActiveDocIndex(0);
              }}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                sourceNation === "japan"
                  ? "bg-white text-rose-700 shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              일본 정부/지자체 고문서
            </button>
          </div>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">
          {sourceNation === "korea"
            ? "우리나라는 신라 시대 우산국 통합 이래 고려와 조선에 이르기까지 일관되고 통일된 국가 지정 통제 기록을 공신력 있는 국책 관찬 지리지로 전수했습니다."
            : "일본의 역사 기록들은 오히려 역설적으로 독도가 자국 영토가 아니며, 조선인들이 정당하게 영유하던 해역임을 국가 기득권 의결 회고로 완벽하게 자백하고 있습니다."}
        </p>

        {/* Dynamic Interactive Viewer Block */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Docs Tab Sidebar */}
          <div className="md:col-span-1 flex md:flex-col gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {selectedDocs.map((doc, idx) => (
              <button
                key={idx}
                onClick={() => setActiveDocIndex(idx)}
                className={`text-left p-3.5 rounded-xl border text-xs font-bold flex-1 md:flex-initial transition-all whitespace-nowrap md:whitespace-normal cursor-pointer ${
                  activeDocIndex === idx
                    ? sourceNation === "korea"
                      ? "bg-emerald-50/50 border-emerald-300 text-emerald-800 shadow-xs"
                      : "bg-rose-50/50 border-rose-300 text-rose-800 shadow-xs"
                    : "bg-slate-50 border-slate-100 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {doc.title}
              </button>
            ))}
          </div>

          {/* Doc detailed card viewport */}
          <div className="md:col-span-2 bg-slate-50/50 border border-slate-100 rounded-2xl p-6 flex flex-col justify-between min-h-[220px]">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  sourceNation === "korea" ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
                }`}>
                  {selectedDocs[activeDocIndex].context}
                </span>
                <span className="text-xs font-semibold text-slate-400 font-mono">
                  Primary Source Doc
                </span>
              </div>

              <div className="space-y-2">
                <h4 className="font-extrabold text-base text-slate-900 border-l-2 border-slate-800 pl-2 leading-none">
                  {selectedDocs[activeDocIndex].title}
                </h4>
                <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-2xs">
                  <p className="text-xs md:text-sm text-slate-800 italic leading-relaxed font-serif">
                    {selectedDocs[activeDocIndex].translation}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-200/50">
              <h5 className="text-[11px] font-bold text-slate-900 flex items-center gap-1">
                <Shield className={`w-3.5 h-3.5 ${sourceNation === "korea" ? "text-emerald-500" : "text-rose-500"}`} />
                학술적 가치 및 주권 귀속 증거:
              </h5>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                {selectedDocs[activeDocIndex].point}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Map Interactive Block */}
      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 shadow-xs space-y-6">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600">
            <MapIcon className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-lg text-slate-900">당대의 시각적 진실: 역사 지도(Map) 대조 분석</h3>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">
          고지도는 당대의 국가 통치자와 주권 연구가들이 영해 및 영토를 어떻게 입증하고 선을 그엇는지 직설적으로 해명하는 거울입니다. 역사에 고정된 대표적 3종 고지도를 선택해 보세요.
        </p>

        {/* Map Grid Selection Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          {oldMaps.map((map, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -4 }}
              onClick={() => setActiveMapIndex(idx)}
              className={`p-5 rounded-xl border bg-white cursor-pointer transition-all flex flex-col justify-between ${
                activeMapIndex === idx
                  ? "border-indigo-500 shadow-sm ring-1 ring-indigo-500/20"
                  : "border-slate-100 hover:border-slate-300 shadow-2xs"
              }`}
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono font-bold text-slate-400">MAP 0{idx + 1}</span>
                  <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-600 text-[9px] font-bold">
                    {map.producer}
                  </span>
                </div>
                <h4 className="font-bold text-sm text-slate-900">{map.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {map.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 text-[10px] text-slate-500 flex items-center gap-1 font-mono">
                <span className="font-bold text-indigo-600">💡 핵심 팩트:</span>
                <span>{map.fact}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Highlight Summary Box depending on Map Selection */}
        <div className="p-4 bg-indigo-950 text-indigo-200 rounded-xl flex items-start gap-3">
          <Globe className="w-5 h-5 text-cyan-300 mt-0.5 shrink-0" />
          <div className="space-y-1">
            <h5 className="text-xs font-bold text-white">독도 영유 기재 판별 확인 — {oldMaps[activeMapIndex].title}</h5>
            <p className="text-xs text-indigo-200/85 leading-relaxed">
              이 지도는 역사적 영토 경계가 인위적인 공작으로 왜곡되기 이전, 한일 영유권이 지리학의 기본 규칙인 채색 및 행정 등재를 통해 매우 합리적이고 객관적으로 정의되었음을 명증합니다.
            </p>
          </div>
        </div>
      </div>

      {/* An-Yongbok Timeline and diplomatic negotiation */}
      <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs space-y-6">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-amber-50 text-amber-600">
            <Calendar className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-lg text-slate-900">어부 ‘안용복’ 사건과 한·일 첫 공식 외교 담판</h3>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">
          17세기 후반, 평범한 조선의 어부인 안용복의 지혜롭고 헌신적인 외교 단판은 일본 에도 막부가 독도를 정식 국경 밖 자치 조선 영토로 기정 선언하도록 이끈 인류 영토사적 쾌거입니다.
        </p>

        {/* Timeline Horizontal flow */}
        <div className="grid md:grid-cols-4 gap-4 relative">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-100 -translate-y-1/2 hidden md:block z-0"></div>

          {anyongbokTimeline.map((item, idx) => (
            <div key={idx} className="bg-slate-50 border border-slate-100 rounded-xl p-4 space-y-2 relative z-10 hover:shadow-2xs transition-all">
              <span className="inline-block px-2.5 py-1 bg-amber-100 text-amber-800 text-[10px] font-bold rounded-full font-mono">
                {item.year}
              </span>
              <h4 className="font-bold text-xs text-slate-900 flex items-center gap-1.5">
                <span className="flex items-center justify-center w-4 h-4 bg-amber-500 text-white rounded-full text-[9px] font-mono">
                  {idx + 1}
                </span>
                {item.title}
              </h4>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                {item.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
