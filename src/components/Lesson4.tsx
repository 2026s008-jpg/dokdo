import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, Send, Download, RefreshCw, Clipboard, CheckCircle, FileText, Sparkles, X, FileSignature } from "lucide-react";
import { ActivityData } from "../types";

export interface Lesson4Props {
  openReflectionModal?: () => void;
}

export default function Lesson4({ openReflectionModal }: Lesson4Props) {
  const [data, setData] = useState<ActivityData>({
    teamNames: "",
    lessonTitle: "",
    coText: "",
    debateAnswers: ["", "", ""],
  });
  const [copied, setCopied] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Load saved content from localStorage on startup and updates
  useEffect(() => {
    const loadSavedData = () => {
      const saved = localStorage.getItem("dokdo_activity_report");
      if (saved) {
        try {
          setData(JSON.parse(saved));
        } catch (e) {
          console.error(e);
        }
      }
    };

    loadSavedData();

    window.addEventListener("dokdo_activity_report_changed", loadSavedData);
    return () => {
      window.removeEventListener("dokdo_activity_report_changed", loadSavedData);
    };
  }, []);

  const handleInputChange = (field: keyof ActivityData, value: any) => {
    const updated = { ...data, [field]: value };
    setData(updated);
    setIsSaved(false);
  };

  const handleDebateAnswerChange = (index: number, val: string) => {
    const newAnswers = [...data.debateAnswers];
    newAnswers[index] = val;
    const updated = { ...data, debateAnswers: newAnswers };
    setData(updated);
    setIsSaved(false);
  };

  // Preset Loaded
  const loadPreset = () => {
    const presetDesc =
      "동해의 평화로운 섬 독도는 다양한 제1차 역사적 사료를 통해 그 주권 체계가 엄격히 입증됩니다. 한국의 『세종실록지리지(1454년)』에는 울릉도와 독도가 날씨가 맑으면 수평선상 육안으로 관측 가능하다고 기록되어 양국의 고대 생활권 인식을 과학적으로 증명합니다. 또한, 일본 메이지 정부 최고 기관이 규정해 내린 『태정관 지령(1877년)』에서도 독도가 일본과 무관한 조선의 영토임을 명백하게 자인했습니다. 비록 러일전쟁 및 현대 배타적 경제수역(EEZ) 협정에서 갈등을 겪었으나, 미래의 주인공인 한일 청소년들은 투명한 역사 진실을 상호 존중하며 함께 번영해야 합니다.";

    setData({
      teamNames: "김한국 (한국 광명고) / 사토 타쿠야 (일본 오사카중)",
      lessonTitle: "진실과 존중으로 쓰는 동해의 아름다운 평화의 섬, 독도",
      coText: presetDesc,
      debateAnswers: [
        "태정관 지령은 일본 최고 국가 행정 기구가 공식 조사를 통해 독도는 일본과 무관하며 조선의 영토라고 대내외적으로 자백한 최상위 공문서이기 때문입니다. 이는 관내 에도시대 발견설의 모든 억측 주장을 법적으로 단숨에 반박합니다.",
        "당시 양국의 영해 200해리 배타적 경제수역이 겹쳤으나 명확한 영토 기준 합의가 타협을 보지 못하자, 국가 안보 및 실질적 조업 관리를 지속하기 위해 외교적 완冲장치로써 일차적 중간수역에 임시 배치한 것입니다.",
        "기성 세대들의 정략적인 역사 교과서 왜곡과 고의 왜곡에서 벗어나, 양국의 자유로운 청소년들이 직접 역사 캠프를 통해 사료 교차 검증을 눈으로 확인하고 평화적 담판을 벌일 때 편견 없는 영구적 우정이 시작되기 때문입니다."
      ]
    });
    setIsSaved(false);
  };

  // Local Storage Save
  const saveToLocalStorage = () => {
    localStorage.setItem("dokdo_activity_report", JSON.stringify(data));
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  // Clear Activity
  const clearForm = () => {
    if (window.confirm("작성 중인 활동지를 모두 초기화하시겠습니까?")) {
      const empty = {
        teamNames: "",
        lessonTitle: "",
        coText: "",
        debateAnswers: ["", "", ""],
      };
      setData(empty);
      localStorage.removeItem("dokdo_activity_report");
    }
  };

  // Generate complete report text for clipboard or download
  const generateFullReportText = () => {
    return `[독도 주권 교육 - 한·일 공동 교과서 집필 결과 보고서]

■ 모둠원 구성 (한/일 공동 집필진):
${data.teamNames || "미입력"}

■ 제안하는 공동 독도 단원 제목:
${data.lessonTitle || "미입력"}

■ 공동 집필 제안 본문:
${data.coText || "미입력"}

--------------------------------------------------
■ 토론 및 성찰 일지 답변:

[Q1] 태정관 지령과 기죽도약도가 일본 주장에 치명적인 역설 반항 카드인 이유는 무엇인가?
답변: ${data.debateAnswers[0] || "미입력"}

[Q2] 신한일어업협정에서 왜 독도가 독립 EEZ 기점이 되지 않고 중간수역에 놓였는가?
답변: ${data.debateAnswers[1] || "미입력"}

[Q3] 한·일 미래 세대의 지속 가능한 평화 학술 교류 활성화가 절실한 이유는 무엇인가?
답변: ${data.debateAnswers[2] || "미입력"}

[작성일자: 2026-05-30 / 대한민국 역사·지리 평화교육위원회 서명 발췌]`;
  };

  // Copy to Clipboard
  const copyToClipboard = () => {
    navigator.clipboard.writeText(generateFullReportText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Download text file
  const downloadTxtFile = () => {
    const element = document.createElement("a");
    const file = new Blob([generateFullReportText()], { type: "text/plain;charset=utf-8" });
    element.href = URL.createObjectURL(file);
    element.download = `Dokdo_Peace_Textbook_Report_${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="space-y-10">
      {/*stage title*/}
      <div className="border-b border-slate-100 pb-5">
        <span className="text-xs font-mono font-bold text-amber-600 uppercase tracking-wider">STAGE 04</span>
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-950 mt-1">
          [수업 활동지] 한·일 평화 공동 교과서 집필하기
        </h2>
        <p className="text-sm text-slate-500 mt-2">
          양국의 왜곡된 자국중심적 감정 대립을 이성으로 다스리며, 한일 중·고등 청소년들이 머리를 모아 직접 공유할 수 있는 객관적이고 평화적인 역사 공동 서술문을 집필하는 실습 공간입니다.
        </p>
      </div>

      {/* Guide Box */}
      <div className="bg-amber-50 border border-amber-200/60 rounded-2xl p-5 md:p-6 space-y-4">
        <h3 className="font-extrabold text-sm text-amber-900 flex items-center gap-1.5">
          <BookOpen className="w-5 h-5 text-amber-600" />
          공동 역사 집필 활동 안내 및 조건
        </h3>
        <ul className="text-xs text-amber-800 space-y-1.5 list-disc pl-4 leading-normal">
          <li><strong>작성 조건:</strong> 앞서 학습한 양국 고문서(세종실록지리지, 태정관 지령 등) 명칭을 최소 2개 이상 교차 근거로 서술할 것.</li>
          <li><strong>서술 논조:</strong> 양국 극단론 비난을 배제하고, 차분한 역사적 사실(Fact) 지향 및 미래 번영 동아시아 평화 공존을 핵심 테마로 기입할 것.</li>
          <li><strong>학습 편의:</strong> 글재주가 서툴거나 예시 완결본을 보고 싶다면, 하단의 <span className="font-bold underline text-amber-950 cursor-pointer" onClick={loadPreset}>‘우수 작성 예시(모범 템플릿) 불러오기’</span> 단추를 클릭해 바로 연구해 볼 수 있습니다.</li>
        </ul>

        <div className="flex flex-wrap gap-2 pt-2 border-t border-amber-200/40">
          <button
            onClick={loadPreset}
            className="px-3.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
          >
            🌟 모범 템플릿 실시간 불러오기
          </button>
          <button
            onClick={clearForm}
            className="px-3 py-1.5 rounded-lg bg-white/80 hover:bg-white text-rose-700 border border-rose-200 font-bold text-xs transition-colors cursor-pointer flex items-center gap-1"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            활동지 초기화
          </button>
        </div>
      </div>

      {/* Main Worksheet Editor */}
      <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-6">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <div className="p-1 px-3 rounded-md bg-slate-900 text-white font-mono text-xs font-bold">
            DRAFT-SHEET
          </div>
          <h4 className="font-bold text-base text-slate-900">한·일 학생 공동 역사 교과서 서술 집필란</h4>
        </div>

        {/* Inputs */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">✍️ 참여 집필 모둠원 (한국/일본 학생)</label>
            <input
              type="text"
              value={data.teamNames}
              onChange={(e) => handleInputChange("teamNames", e.target.value)}
              placeholder="예: 최빛나 (한국 우정고) / 켄타 아키라 (일본 쿄토중)"
              className="w-full text-xs p-3 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-indigo-500 bg-slate-50/50"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">🏷️ 제안하는 평화 독도 단원 제목</label>
            <input
              type="text"
              value={data.lessonTitle}
              onChange={(e) => handleInputChange("lessonTitle", e.target.value)}
              placeholder="예: 갈등의 동해를 넘어 평화의 등대로 솟은 독도"
              className="w-full text-xs p-3 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-indigo-500 bg-slate-50/50"
            />
          </div>
        </div>

        {/* Big Essay Editor */}
        <div className="space-y-1">
          <div className="flex justify-between items-center flex-wrap gap-2 pb-1">
            <div className="flex items-center gap-2">
              <label className="text-xs font-bold text-slate-700">📖 공동 집필 본문 제안서 (10줄 이내)</label>
              <button
                type="button"
                onClick={openReflectionModal}
                className="px-2.5 py-1.5 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white text-[10px] font-bold rounded-lg flex items-center gap-1 transition-all shadow-xs cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>소감문 작성하기 (AI 자동)</span>
              </button>
            </div>
            <span className="text-[10px] text-slate-400 font-mono">
              글자 수: {data.coText.length}자
            </span>
          </div>
          <textarea
            rows={6}
            value={data.coText}
            onChange={(e) => handleInputChange("coText", e.target.value)}
            placeholder="이곳에 한일 중·고등학교 역사 수업에 함께 실을 독도 사실 단원 내용을 객관적 어조로 직접 집필해 주세요... 혹은 상단의 '소감문 작성하기' 단추를 이용해 AI의 맞춤형 단락 추천을 받아볼 수 있습니다."
            className="w-full text-xs p-4 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-indigo-500 bg-slate-50/50 leading-relaxed font-serif"
          />
        </div>
      </div>

      {/* Reflection debate answers list */}
      <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-6">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <span className="p-1 px-3 rounded-md bg-indigo-50 text-indigo-700 font-mono text-xs font-bold">
            REFORMS
          </span>
          <h4 className="font-bold text-base text-slate-900">독도 평화 대화 및 성찰 주관식 답변지</h4>
        </div>

        <div className="space-y-6">
          {/* Question 1 */}
          <div className="space-y-2">
            <div className="bg-indigo-50/50 rounded-xl p-3 border border-indigo-100/30">
              <span className="text-[10px] font-bold text-indigo-700 font-mono block">DISCUSSION QUESTION 01</span>
              <p className="text-xs font-bold text-slate-900 leading-normal">
                1. 일본의 1877년 『태정관 지령』 및 첨부 고지도 『기죽도약도』가 현대 일본 정부의 "에도시대 독도 일본영유설" 역사 주장을 원천적으로 무력화시키는 이유를 서술해 봅시다.
              </p>
            </div>
            <textarea
              rows={2}
              value={data.debateAnswers[0]}
              onChange={(e) => handleDebateAnswerChange(0, e.target.value)}
              placeholder="예: 메이지 일본 최고 정치행정 기구인 태정관이 긴밀히 심의하여 조선 영유권을 기정 공인해 내려보낸 완결적 주권 공문서이기 때문입니다."
              className="w-full text-xs p-3 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-indigo-500 bg-slate-50/50"
            />
          </div>

          {/* Question 2 */}
          <div className="space-y-2">
            <div className="bg-indigo-50/50 rounded-xl p-3 border border-indigo-100/30">
              <span className="text-[10px] font-bold text-indigo-700 font-mono block">DISCUSSION QUESTION 02</span>
              <p className="text-xs font-bold text-slate-900 leading-normal">
                2. 1998년 체결된 '신한일어업협정'에서 왜 독도가 독립적 독자 영토 기준 EEZ 기점이 되지 못하고 양방의 임시 '중간수역' 안에 설정되었는지, 당시 협상 당시 한계와 배경을 분석해 보자.
              </p>
            </div>
            <textarea
              rows={2}
              value={data.debateAnswers[1]}
              onChange={(e) => handleDebateAnswerChange(1, e.target.value)}
              placeholder="배경 요약을 근거로 적어보세요..."
              className="w-full text-xs p-3 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-indigo-500 bg-slate-50/50"
            />
          </div>

          {/* Question 3 */}
          <div className="space-y-2">
            <div className="bg-indigo-50/50 rounded-xl p-3 border border-indigo-100/30">
              <span className="text-[10px] font-bold text-indigo-700 font-mono block">DISCUSSION QUESTION 03</span>
              <p className="text-xs font-bold text-slate-900 leading-normal">
                3. 한일 우익 단체의 자극적 행동주의에 휩쓸리지 않고, 한일 양국 미래 청소년 역사 교류회 및 대학생 평화 학술 캠프 활성화가 독도 치유의 결정적 열쇠인 까닭은 무엇일까요?
              </p>
            </div>
            <textarea
              rows={2}
              value={data.debateAnswers[2]}
              onChange={(e) => handleDebateAnswerChange(2, e.target.value)}
              placeholder="자신의 이성적인 생각을 정성껏 적어보세요..."
              className="w-full text-xs p-3 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-indigo-500 bg-slate-50/50"
            />
          </div>
        </div>

        {/* Actions Button Footers */}
        <div className="pt-4 flex flex-wrap gap-3 border-t border-slate-100 justify-end">
          <button
            onClick={saveToLocalStorage}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold shadow-xs transition-all cursor-pointer flex items-center gap-1.5 ${
              isSaved
                ? "bg-emerald-600 text-white"
                : "bg-slate-100 hover:bg-slate-200 text-slate-800"
            }`}
          >
            {isSaved ? <CheckCircle className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
            {isSaved ? "브라우저에 보관함 저장 완료!" : "임시 보관함에 결과 저장"}
          </button>

          <button
            onClick={copyToClipboard}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold shadow-xs transition-style duration-200 cursor-pointer flex items-center gap-1.5 ${
              copied
                ? "bg-indigo-600 text-white"
                : "bg-slate-800 hover:bg-slate-900 text-slate-100"
            }`}
          >
            <Clipboard className="w-4 h-4" />
            {copied ? "클립보드에 제안 원고 사본 복사됨!" : "집필문 전체 복사"}
          </button>

          <button
            onClick={downloadTxtFile}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            종합 활동 결과 보고서(.txt) 소장하기
          </button>
        </div>
      </div>
    </div>
  );
}
