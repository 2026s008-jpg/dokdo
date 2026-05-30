import React, { useState } from "react";
import { motion } from "motion/react";
import { Navigation, Compass, Eye, Map, ShieldCheck, Sun, Cloud, CloudRain } from "lucide-react";

export default function Lesson1() {
  const [weather, setWeather] = useState<"clear" | "cloudy" | "foggy">("clear");
  const [activeSegment, setActiveSegment] = useState<"territory" | "sea" | "sky" | "eez">("territory");

  // Distance comparison
  const distances = [
    { label: "울릉도 ↔ 독도", distance: 87.4, note: "가장 가까운 거리", bg: "bg-gradient-to-r from-blue-500 to-cyan-400" },
    { label: "일본 오키섬 ↔ 독도", distance: 157.5, note: "일본에서 가장 가까운 도서", bg: "bg-slate-400" },
    { label: "한반도 죽변(울진) ↔ 독도", distance: 216.8, note: "한반도 본토와의 거리", bg: "bg-indigo-400" },
  ];

  // Visual simulation factors
  const weatherDetails = {
    clear: {
      label: "맑음",
      icon: Sun,
      ullungdoCanSee: true,
      okishimaCanSee: false,
      desc: "맑은 날, 울릉도 고지대에서는 육안으로 독도가 뚜렷하게 관측됩니다. 반면 오키섬에서는 수평선에 가려 절대 볼 수 없습니다.",
      seaColor: "bg-blue-600",
      bgGradient: "from-sky-300 to-sky-100",
    },
    cloudy: {
      label: "구름 많음",
      icon: Cloud,
      ullungdoCanSee: true,
      okishimaCanSee: false,
      desc: "구름이 껴 있어도 높은 고도에서는 울릉도 동쪽 수평선 끝에 독도 실루엣이 나타납니다.",
      seaColor: "bg-blue-700",
      bgGradient: "from-slate-400 to-slate-200",
    },
    foggy: {
      label: "안개/해무",
      icon: CloudRain,
      ullungdoCanSee: false,
      okishimaCanSee: false,
      desc: "짙은 해무가 낄 때는 울릉도에서도 보이지 않습니다. 하지만 맑은 날 관측성 유무가 자국 영토 의식의 핵심 시야를 보증합니다.",
      seaColor: "bg-slate-500",
      bgGradient: "from-slate-600 to-slate-400",
    },
  };

  const domainData = {
    territory: {
      title: "영토 (Territory)",
      badge: "행정 구역",
      text: "경상북도 울릉군 울릉읍 독도리 1~96번지에 해당하는 엄연한 대한민국의 행정 영토입니다. 상주 주민과 독도경비대원이 살고 있는 유인도입니다.",
      details: "총면적 187,554 m² (동도: 73,297 m², 서도: 88,740 m², 89개 바위섬)",
    },
    sea: {
      title: "영해 (Territorial Sea)",
      badge: "주권 수역",
      text: "영토에 인접한 해역으로, 기선으로부터 12해리(약 22km)까지 지정됩니다. 대한민국은 독도 주변 12해리를 완전한 영해로 관할하며 불법 어선을 단속합니다.",
      details: "1해리 = 1,852m 기준. 주권적 어업권 및 해양 경찰 관리",
    },
    sky: {
      title: "영공 (Airspace)",
      badge: "주권 상공",
      text: "영토와 영해의 수직 상공(대기권 범위)을 포함하며, 독도 상공은 대한민국 공군의 방공식별구역(KADIZ)에 완벽하고 명확하게 소속되어 있습니다.",
      details: "영토·영해 수직 100km 상공까지 관할 권한",
    },
    eez: {
      title: "배타적 경제수역 (EEZ)",
      badge: "경제적 권리 수역",
      text: "영해로부터 최대 200해리까지의 수역 중 영해를 제외한 범위입니다. 천연가스, 메탄하이드레이트 등 풍부한 지하자원과 해양생물의 탐사·개발 권한을 가집니다.",
      details: "독도 인근 해역은 황금어장 및 미래 청정 에너지의 보고",
    },
  };

  return (
    <div className="space-y-10">
      {/* Lesson Header */}
      <div className="border-b border-slate-100 pb-5">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-wider">STAGE 01</span>
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-950 mt-1">
          독도의 지리적 특성과 영역의 이해
        </h2>
        <p className="text-sm text-slate-500 mt-2">
          독도가 대한민국의 영토임을 이해하는 첫걸음은 물리학적, 지리학적 사실과 국제법상의 국가 영역 구도를 직관적으로 확립하는 것입니다.
        </p>
      </div>

      {/* Grid Layout for Interactive content */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* distance chart card */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 rounded-lg bg-blue-50 text-blue-600">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-slate-900">지리적 위치와 물리적 거리 비교</h3>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            독도는 홀로 떠 있는 외로운 인위적 고립도가 아니라, 산맥의 확장선 상에서 <strong>울릉도와 자연적·유기적으로 연결된</strong> 우리 영토의 동쪽 끝입니다.
          </p>

          <div className="space-y-4">
            {distances.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-800">{item.label}</span>
                  <span className="text-indigo-600 font-mono">{item.distance} km</span>
                </div>
                <div className="w-full bg-slate-100 h-6 rounded-full overflow-hidden relative">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.distance / 250) * 100}%` }}
                    transition={{ duration: 0.8, delay: idx * 0.1 }}
                    className={`h-full ${item.bg} flex items-center px-3`}
                  />
                  <span className="absolute left-2 top-1 text-[10px] text-slate-800 font-medium">
                    {item.note}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 bg-blue-50 border border-blue-100/50 rounded-xl text-xs text-blue-800 leading-snug">
            📌 <strong>지리적 팩트 체크:</strong> 울릉도에서 독도까지의 거리는 <strong>87.4 km</strong>로, 일본 오키섬(<strong>157.5 km</strong>)보다 약 1.8배 가까워 지리적 인접성이 월등합니다.
          </div>
        </div>

        {/* Visual Line of Sight Simulator */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-cyan-50 text-cyan-600">
                <Eye className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg text-slate-950">지리적 육안 관측성 기상 시뮬레이터</h3>
            </div>
            {/* Weather Selector */}
            <div className="flex bg-slate-100 p-0.5 rounded-lg text-xs font-medium">
              {(Object.keys(weatherDetails) as Array<keyof typeof weatherDetails>).map((type) => {
                const WIcon = weatherDetails[type].icon;
                return (
                  <button
                    key={type}
                    onClick={() => setWeather(type)}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                      weather === type
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-400 hover:text-slate-600"
                    }`}
                  >
                    <WIcon className="w-3.5 h-3.5" />
                    <span>{weatherDetails[type].label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            지리학과 역사학에서 <strong>‘육안 관측 성공 여부’</strong>는 해당 영토의 발견과 생활 영역 편입 가능성을 규정하는 핵심 척도입니다. 날씨를 조절하며 확인해 보세요.
          </p>

          {/* Vision Stage Drawing */}
          <div className={`relative h-32 rounded-xl overflow-hidden bg-gradient-to-b ${weatherDetails[weather].bgGradient} transition-colors duration-500`}>
            {/* Sea */}
            <div className={`absolute bottom-0 w-full h-12 ${weatherDetails[weather].seaColor} transition-colors duration-500 flex items-center justify-around`}>
              <div className="text-[10px] text-white/50 font-bold font-mono">동해 (EAST SEA)</div>
            </div>

            {/* Clouds or Fog effects */}
            {weather === "cloudy" && (
              <div className="absolute top-4 left-0 right-0 flex justify-around opacity-40">
                <div className="w-16 h-4 bg-white rounded-full blur-xs"></div>
                <div className="w-24 h-6 bg-white rounded-full blur-xs"></div>
                <div className="w-12 h-3 bg-white rounded-full blur-xs animate-pulse"></div>
              </div>
            )}
            {weather === "foggy" && (
              <div className="absolute inset-0 bg-white/40 backdrop-blur-xs transition-opacity duration-500"></div>
            )}

            {/* Ullungdo Island representation (Left) */}
            <div className="absolute left-4 bottom-8 flex flex-col items-center">
              <div className="w-12 h-8 bg-slate-700/80 rounded-t-full relative">
                <div className="absolute top-1 left-2 text-[8px] text-white font-bold font-mono">울릉도</div>
              </div>
            </div>

            {/* Dokdo representation (Right Horizon) */}
            <div className="absolute right-1/4 bottom-11 flex gap-1 items-end">
              {weatherDetails[weather].ullungdoCanSee ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex gap-1 items-end relative"
                >
                  {/* West Island */}
                  <div className="w-6 h-4 bg-slate-800 rounded-t-lg relative">
                    <span className="absolute -top-3 left-0 text-[6px] text-slate-800 font-bold font-mono">서도</span>
                  </div>
                  {/* East Island */}
                  <div className="w-4 h-3 bg-slate-800 rounded-t-md relative">
                    <span className="absolute -top-3 left-0 text-[6px] text-slate-800 font-bold font-mono">동도</span>
                  </div>

                  <span className="absolute -top-2 left-6 text-[10px] text-emerald-600 font-extrabold whitespace-nowrap bg-emerald-100 px-1 rounded">관측됨!</span>
                </motion.div>
              ) : (
                <div className="text-[9px] text-slate-500 font-bold">해무속 은폐</div>
              )}
            </div>

            {/* Okishima (Japan) (Very far visual block right side) */}
            <div className="absolute right-3 bottom-8 flex flex-col items-center opacity-70">
              <div className="w-8 h-4 bg-slate-600/40 rounded-t-full relative">
                <div className="absolute top-1 left-1.5 text-[6px] text-slate-100 font-medium font-mono">오키섬</div>
              </div>
              <span className="absolute -top-4 text-[7px] text-rose-500 font-extrabold whitespace-nowrap">안보임 (곡률 한계 157.5km)</span>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <h4 className="font-bold text-slate-800 flex items-center gap-1">
              <span>💡 분석 결과:</span>
              <span className={weatherDetails[weather].ullungdoCanSee ? "text-emerald-600" : "text-amber-600"}>
                울릉도 고지대 {weatherDetails[weather].ullungdoCanSee ? "관측 성공" : "기상 변수로 관측 일시 차단"}
              </span>
            </h4>
            <p className="text-slate-600 leading-relaxed text-[11px]">
              {weatherDetails[weather].desc} 울릉도 주민들은 아주 옛날부터 동쪽 수평선 끝의 섬(독도)을 자연스럽게 인지하고 생활권에 통합시켰습니다.
            </p>
          </div>
        </div>
      </div>

      {/* Nation Territory Elements (Tabs interactive) */}
      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 shadow-xs space-y-6">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600">
            <Map className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-lg text-slate-900">국가 영역(Territory)의 삼요소와 독도</h3>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">
          독도 영유권을 둘러싼 지위는 영토, 영해, 영공, 배타적 경제수역(EEZ)의 유기적인 결합 속에서 실질적으로 보장됩니다. 탭을 눌러 각 영역 정보를 명확하게 대조해 보세요.
        </p>

        {/* Tab Header Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-slate-200/60 p-1.5 rounded-xl">
          {(Object.keys(domainData) as Array<keyof typeof domainData>).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveSegment(tab)}
              className={`py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeSegment === tab
                  ? "bg-white text-indigo-600 shadow-sm"
                  : "text-slate-500 hover:bg-white/40 hover:text-slate-700"
              }`}
            >
              {domainData[tab].title.split(" (")[0]}
            </button>
          ))}
        </div>

        {/* Tab Detail View */}
        <motion.div
          key={activeSegment}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white border border-slate-100 rounded-xl p-5 shadow-xs space-y-4"
        >
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h4 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-indigo-500" />
              {domainData[activeSegment].title}
            </h4>
            <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-bold">
              {domainData[activeSegment].badge}
            </span>
          </div>

          <p className="text-xs text-slate-700 leading-relaxed">
            {domainData[activeSegment].text}
          </p>

          <div className="t-2 pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex items-center gap-1 font-mono">
            <span className="font-bold text-indigo-600">📌 세부 수치:</span>
            <span>{domainData[activeSegment].details}</span>
          </div>
        </motion.div>
      </div>

      {/* Address & Road name System */}
      <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-2xl p-6 md:p-8 shadow-md space-y-6">
        <div className="flex items-center gap-2 text-cyan-300">
          <Navigation className="w-5 h-5" />
          <h3 className="font-bold text-lg">독도의 현대적 주소와 도로명 체계</h3>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
          대한민국은 상주하는 주민과 전경대원이 살고 있는 현실에 기반하여 고유의 도로명을 직접 제정·부여했습니다. 이는 독도가 소극적 무인도가 아닌 영유가 완전한 실효적 영토임을 법상 및 실제 생활에서도 증명합니다.
        </p>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="p-5 bg-white/5 rounded-xl border border-white/10 space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-extrabold text-white text-base">동도 (East Island)</span>
              <span className="px-2 py-0.5 rounded bg-amber-500/30 text-amber-300 text-[9px] font-mono font-bold">경비대/등대 위치</span>
            </div>
            <p className="text-xs text-slate-300 font-medium">경상북도 울릉군 울릉읍 독도리 이사부길</p>
            <div className="space-y-1 text-slate-400 text-[11px]">
              <p>• <strong>명칭 기원:</strong> 신라 512년 울릉국을 복속시킨 <strong>‘이사부 장군’</strong>의 이름 적용</p>
              <p>• <strong>주요 시설:</strong> 독도경비대 병영, 독도 무인 등대, 한반도 문양이 새겨진 ‘한반도바위’</p>
            </div>
          </div>

          <div className="p-5 bg-white/5 rounded-xl border border-white/10 space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-extrabold text-white text-base">서도 (West Island)</span>
              <span className="px-2 py-0.5 rounded bg-cyan-500/30 text-cyan-300 text-[9px] font-mono font-bold">주민숙소 위치</span>
            </div>
            <p className="text-xs text-slate-300 font-medium">경상북도 울릉군 울릉읍 독도리 안용복길</p>
            <div className="space-y-1 text-slate-400 text-[11px]">
              <p>• <strong>명칭 기원:</strong> 조선 시대 일본으로 넘어가 독도 국경을 담판지은 어부 <strong>‘안용복’</strong>의 이름 적용</p>
              <p>• <strong>주요 시설:</strong> 독도 주민(숙소 및 생업 근거지), 유일한 비상 음용수원인 ‘물골’ 구릉</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
