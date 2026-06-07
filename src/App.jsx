// npm install lucide-react recharts firebase
import React, { useState, useEffect, useRef } from 'react';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, signInAnonymously } from 'firebase/auth';
import { getFirestore, doc, setDoc, onSnapshot } from 'firebase/firestore';
import { Check, X, Home, ChevronRight, RefreshCw, BarChart2, BookOpen, User, ArrowRight, HelpCircle } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

const APP_ID = "QuizApp_OM_PastExam_3_6_001";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

// 画像・テーブルのインラインSVG/HTMLコンポーネント
const renderQuestionDiagram = (id) => {
  if (id === 6) {
    return (
      <div className="w-full overflow-x-auto my-6">
        <div className="text-slate-300 mb-2 font-bold text-sm">【調査結果】</div>
        <table className="w-full text-sm text-left text-slate-300 border-collapse border border-slate-700 shadow-lg">
          <thead className="bg-slate-800 text-slate-100">
            <tr>
              <th className="border border-slate-700 px-4 py-3">設備</th>
              <th className="border border-slate-700 px-4 py-3">稼働時間(h)</th>
              <th className="border border-slate-700 px-4 py-3">故障回数(回)</th>
              <th className="border border-slate-700 px-4 py-3">修復時間(h)</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-slate-900/50 hover:bg-slate-800 transition-colors">
              <td className="border border-slate-700 px-4 py-3 font-bold text-indigo-300">A</td>
              <td className="border border-slate-700 px-4 py-3">100</td>
              <td className="border border-slate-700 px-4 py-3">10</td>
              <td className="border border-slate-700 px-4 py-3">140</td>
            </tr>
            <tr className="bg-slate-900/80 hover:bg-slate-800 transition-colors">
              <td className="border border-slate-700 px-4 py-3 font-bold text-sky-300">B</td>
              <td className="border border-slate-700 px-4 py-3">200</td>
              <td className="border border-slate-700 px-4 py-3">5</td>
              <td className="border border-slate-700 px-4 py-3">40</td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }
  if (id === 9) {
    return (
      <div className="bg-slate-800/80 p-6 rounded-xl border border-slate-600 my-6 text-slate-200 text-sm w-fit mx-auto shadow-inner">
        <div className="font-bold mb-4 text-indigo-300 border-b border-slate-600 pb-2 flex items-center gap-2">
          <BookOpen size={18}/> 自主保全の7つのステップ
        </div>
        <div className="flex flex-col gap-3 font-medium">
          <div className="flex items-center gap-3">１． <span className="inline-block border-b-2 border-indigo-400 w-40 text-center text-yellow-300 pb-1">（　Ａ　）</span></div>
          <div className="flex items-center gap-3">２． <span className="w-40 pl-2">発生源･困難個所対策</span></div>
          <div className="flex items-center gap-3">３． <span className="inline-block border-b-2 border-indigo-400 w-40 text-center text-yellow-300 pb-1">（　Ｂ　）</span></div>
          <div className="flex items-center gap-3">４． <span className="w-40 pl-2">総点検</span></div>
          <div className="flex items-center gap-3">５． <span className="w-40 pl-2">自主点検</span></div>
          <div className="flex items-center gap-3">６． <span className="inline-block border-b-2 border-indigo-400 w-40 text-center text-yellow-300 pb-1">（　Ｃ　）</span></div>
          <div className="flex items-center gap-3">７． <span className="w-40 pl-2">自主管理の徹底</span></div>
        </div>
      </div>
    );
  }
  return null;
};

const renderExplanationDiagram = (id) => {
  if (id === 1) {
    return (
      <div className="w-full overflow-x-auto mt-6 bg-slate-900 p-6 rounded-xl border border-slate-700 shadow-lg">
        <div className="text-slate-300 mb-4 font-bold text-sm">【特性要因図のイメージ】</div>
        <svg viewBox="0 0 500 220" className="w-full min-w-[400px] h-auto drop-shadow-md">
          <line x1="50" y1="110" x2="400" y2="110" stroke="#818cf8" strokeWidth="6" strokeLinecap="round" />
          <polygon points="400,95 425,110 400,125" fill="#818cf8" />
          <rect x="435" y="90" width="65" height="40" rx="4" fill="#312e81" stroke="#6366f1" strokeWidth="2" />
          <text x="467" y="115" fill="#f8fafc" fontSize="14" fontWeight="bold" textAnchor="middle">特性</text>
          <text x="467" y="145" fill="#94a3b8" fontSize="12" textAnchor="middle">(結果)</text>
          
          <line x1="150" y1="30" x2="200" y2="110" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
          <line x1="270" y1="30" x2="320" y2="110" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
          <rect x="110" y="10" width="70" height="26" rx="4" fill="#1e293b" stroke="#475569" />
          <text x="145" y="27" fill="#f1f5f9" fontSize="12" textAnchor="middle">要因 (人)</text>
          <rect x="230" y="10" width="70" height="26" rx="4" fill="#1e293b" stroke="#475569" />
          <text x="265" y="27" fill="#f1f5f9" fontSize="12" textAnchor="middle">要因 (機械)</text>

          <line x1="150" y1="190" x2="200" y2="110" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
          <line x1="270" y1="190" x2="320" y2="110" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
          <rect x="110" y="184" width="70" height="26" rx="4" fill="#1e293b" stroke="#475569" />
          <text x="145" y="201" fill="#f1f5f9" fontSize="12" textAnchor="middle">要因 (材料)</text>
          <rect x="230" y="184" width="70" height="26" rx="4" fill="#1e293b" stroke="#475569" />
          <text x="265" y="201" fill="#f1f5f9" fontSize="12" textAnchor="middle">要因 (方法)</text>
        </svg>
      </div>
    );
  }
  if (id === 6) {
    return (
      <div className="w-full overflow-x-auto mt-6">
        <table className="w-full text-sm text-left text-slate-300 border-collapse border border-slate-700 shadow-lg">
          <thead className="bg-slate-800 text-slate-100">
            <tr>
              <th className="border border-slate-700 px-4 py-3">設備</th>
              <th className="border border-slate-700 px-4 py-3">MTBF (稼働時間/故障回数)</th>
              <th className="border border-slate-700 px-4 py-3">MTTR (修復時間/故障回数)</th>
              <th className="border border-slate-700 px-4 py-3">可用率 (稼働時間/総時間)</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-slate-900/50">
              <td className="border border-slate-700 px-4 py-3 font-bold">A</td>
              <td className="border border-slate-700 px-4 py-3">10 h</td>
              <td className="border border-slate-700 px-4 py-3">14 h</td>
              <td className="border border-slate-700 px-4 py-3">100 / 240 ≒ 41.7%</td>
            </tr>
            <tr className="bg-slate-900/80">
              <td className="border border-slate-700 px-4 py-3 font-bold">B</td>
              <td className="border border-slate-700 px-4 py-3 text-indigo-400 font-bold">40 h (長い)</td>
              <td className="border border-slate-700 px-4 py-3">8 h</td>
              <td className="border border-slate-700 px-4 py-3 text-indigo-400 font-bold">200 / 240 ≒ 83.3% (高い)</td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }
  if (id === 7) {
    return (
      <div className="w-full overflow-x-auto mt-6 bg-slate-900 p-6 rounded-xl border border-slate-700 shadow-lg">
        <div className="text-slate-300 mb-4 font-bold text-sm">【保全活動の種類】</div>
        <svg viewBox="0 0 600 300" className="w-full min-w-[500px] h-auto drop-shadow-md">
          <rect x="30" y="130" width="100" height="40" rx="6" fill="#312e81" stroke="#6366f1" strokeWidth="2" />
          <text x="80" y="155" fill="#f8fafc" fontSize="14" fontWeight="bold" textAnchor="middle">保全活動</text>
          
          <line x1="130" y1="150" x2="180" y2="150" stroke="#94a3b8" strokeWidth="2" />
          <line x1="180" y1="70" x2="180" y2="230" stroke="#94a3b8" strokeWidth="2" />

          <line x1="180" y1="70" x2="220" y2="70" stroke="#94a3b8" strokeWidth="2" />
          <line x1="180" y1="230" x2="220" y2="230" stroke="#94a3b8" strokeWidth="2" />
          
          <text x="230" y="65" fill="#cbd5e1" fontSize="12">設備を維持する活動</text>
          <text x="230" y="225" fill="#cbd5e1" fontSize="12">設備を改善する活動</text>

          <line x1="335" y1="70" x2="360" y2="70" stroke="#94a3b8" strokeWidth="2" />
          <line x1="360" y1="40" x2="360" y2="100" stroke="#94a3b8" strokeWidth="2" />
          <line x1="360" y1="40" x2="390" y2="40" stroke="#94a3b8" strokeWidth="2" />
          <line x1="360" y1="100" x2="390" y2="100" stroke="#94a3b8" strokeWidth="2" />

          <rect x="390" y="20" width="90" height="40" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="2" />
          <text x="435" y="45" fill="#e2e8f0" fontSize="13" fontWeight="bold" textAnchor="middle">予防保全</text>

          <rect x="390" y="80" width="90" height="40" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="2" />
          <text x="435" y="105" fill="#e2e8f0" fontSize="13" fontWeight="bold" textAnchor="middle">事後保全</text>

          <line x1="480" y1="40" x2="510" y2="40" stroke="#94a3b8" strokeWidth="2" />
          <line x1="510" y1="20" x2="510" y2="60" stroke="#94a3b8" strokeWidth="2" />
          <line x1="510" y1="20" x2="530" y2="20" stroke="#94a3b8" strokeWidth="2" />
          <line x1="510" y1="60" x2="530" y2="60" stroke="#94a3b8" strokeWidth="2" />
          <text x="540" y="25" fill="#cbd5e1" fontSize="12">定期保全</text>
          <text x="540" y="65" fill="#cbd5e1" fontSize="12">集中保全</text>

          <line x1="335" y1="230" x2="360" y2="230" stroke="#94a3b8" strokeWidth="2" />
          <line x1="360" y1="200" x2="360" y2="260" stroke="#94a3b8" strokeWidth="2" />
          <line x1="360" y1="200" x2="390" y2="200" stroke="#94a3b8" strokeWidth="2" />
          <line x1="360" y1="260" x2="390" y2="260" stroke="#94a3b8" strokeWidth="2" />

          <rect x="390" y="180" width="90" height="40" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="2" />
          <text x="435" y="205" fill="#e2e8f0" fontSize="13" fontWeight="bold" textAnchor="middle">改良保全</text>

          <rect x="390" y="240" width="90" height="40" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="2" />
          <text x="435" y="265" fill="#e2e8f0" fontSize="13" fontWeight="bold" textAnchor="middle">保全予防</text>
        </svg>
      </div>
    );
  }
  return null;
};

const QUESTIONS = [
  {
    id: 1,
    title: "QC7つ道具",
    badge: "令和元年 第11問",
    question: "QC7つ道具に関する記述として、最も適切なものはどれか。",
    options: [
      "ア　管理図は、2つの対になったデータをXY軸上に表した図である。",
      "イ　特性要因図は、原因と結果の関係を魚の骨のように表した図である。",
      "ウ　パレート図は、不適合の原因を発生件数の昇順に並べた図である。",
      "エ　ヒストグラムは、時系列データを折れ線グラフで表した図である。"
    ],
    answer: 1,
    explanation: `解答：イ\n本問は、QC７つ道具に関する問題です。\n\n選択肢アですが、管理図は２つの対になったデータではなく、観測した個々のデータを表したグラフです。従って、不適切な記述です。\n\n選択肢イですが、特性要因図は、原因（要因）と結果（特性）の関係を魚の骨のように表わすことで、複合的な要因を整理する手法です。従って、適切な記述です。\n\n選択肢ウですが、パレート図は、不適合の原因を発生件数の昇順ではなく、降順で並べた図です。\n\n選択肢エですが、時系列データを折れ線グラフではなく、棒グラフで表した図です。従って、不適切な記述です。`
  },
  {
    id: 2,
    title: "QC7つ道具と新QC7つ道具",
    badge: "令和4年 第11問",
    question: "QC7つ道具と新QC7つ道具に関する記述として、最も適切なものはどれか。",
    options: [
      "ア　管理図は、時系列データをヒストグラムで表した図である。",
      "イ　散布図は、不具合を原因別に集計し、件数が多い順に並べた図である。",
      "ウ　特性要因図は、原因と結果、目的と手段などが複雑に絡み合った問題の因果関係を表した図である。",
      "エ　パレート図は、項目別に層別して出現頻度の高い順に並べるとともに、累積和を表した図である。",
      "オ　連関図は、原因と結果の関係を魚の骨のように表した図である。"
    ],
    answer: 3,
    explanation: `解答：エ\nQC7つ道具と新QC7つ道具に関する出題です。各ツールの特徴について、基本的な内容が問われています。\nQC7つ道具は、品質の改善活動をするための手法を7つ集めたものです。品質を向上させるための数値データを使った分析が中心で、①管理図、②パレート図、③ヒストグラム、④散布図、⑤特性要因図、⑥チェックシート、⑦層別があります。\n新QC7つ道具は、言語データを使って情報を整理し、発想を導くための手法を7つにまとめたものです。新QC7つ道具には、①親和図法、②連関図法、③系統図法、④マトリックス図法、⑤マトリックスデータ解析法、⑥PDPC法、⑦アロー・ダイヤグラム法があります。\n\n選択肢アは不適切な記述です。管理図は、測定した値を折れ線グラフにした図です。\n選択肢イは不適切な記述です。本肢はパレート図の説明です。散布図とは、2つの特性をX軸とY軸に取り、データを点でプロットしたものです。\n選択肢ウは不適切な記述です。本肢は連関図法の説明です。特性要因図とは、ある特性とそれをもたらす様々な要因の関係を図で表したものです。\n選択肢エは適切な記述です。パレート図は、項目別に不良数などの件数を数えて、多い順に並べたグラフです。\n選択肢オは不適切な記述です。本肢は特性要因図の説明です。連関図とは、原因と結果、目的と手段が絡みあった問題について、関係を明確にする手法です。`
  },
  {
    id: 3,
    title: "設計・製造段階における品質",
    badge: "平成25年 第5問",
    question: "設計・製造段階における品質に関する記述として、最も適切なものはどれか。",
    options: [
      "ア　製造品質は、製造段階で責任を持つべき品質であり、｢ねらいの品質｣と呼ばれている。",
      "イ　設計品質は、品質特性に対する品質目標であり、｢できばえの品質｣と呼ばれている。",
      "ウ　代用特性は、品質特性を直接測定することが困難な場合に、その代わりとして用いられる特性である。",
      "エ　品質特性は、顧客の要求をそのまま表現した特性であり、製品価格もその1つである。"
    ],
    answer: 2,
    explanation: `解答：ウ\n品質は、主に「ねらいの品質（設計品質）」と「できばえの品質（製造品質）」の2つに分けられます。\n\n選択肢アは不適切な記述です。製造品質は「できばえの品質」と呼ばれます。\n選択肢イは不適切な記述です。設計品質は「ねらいの品質」と呼ばれます。\n選択肢ウは適切な記述です。代用特性に関する正しい説明です。\n選択肢エは不適切な記述です。製品価格は、顧客の要求をそのまま表現した特性ではなく、製品に本来備わっている性質とはいえません。よって選択肢エは不適切です。`
  },
  {
    id: 4,
    title: "TQMの3つの原則",
    badge: "平成25年 第13問",
    question: "TQMの3つの原則である①目的に関する原則、②手段に関する原則、③目的の達成と手段の実践を支える組織の運営に関する原則について、それぞれの原則に含まれる内容の組み合わせとして、最も適切なものはどれか。",
    options: [
      "ア　源流管理、再発防止、事実に基づく管理。",
      "イ　潜在トラブルの顕在化、QCD結果に基づく管理、教育・訓練の重視。",
      "ウ　品質第一、重点志向、標準化。",
      "エ　マーケットイン、プロセス重視、未然防止。"
    ],
    answer: 0,
    explanation: `解答：ア\nTQMの3つの原則とその構成要素に関する問題です。\n「目的に関する原則」「手段に関する原則」「組織の運営に関する原則」の内容を正しく理解しておく必要があります。\n\n選択肢ウについて、「品質第一」は顧客視点に立つことを重視する考え方で、「目的に関する原則」に含まれる内容です。よって選択肢ウは不適切です。なお、「重点志向」と｢標準化」の考え方は「手段に関する原則」に含まれる内容です。\n選択肢エについて、「マーケットイン」は、顧客視点に立つことを重視する考え方で「目的に関する原則」に含まれる内容です。よって選択肢エは不適切です。なお、「プロセス重視」と「未然防止」の考え方は「手段に関する原則」に含まれる内容です。`
  },
  {
    id: 5,
    title: "設備総合効率",
    badge: "令和2年 第20問",
    question: "設備総合効率に関する記述として、最も適切なものはどれか。",
    options: [
      "ア　作業方法を変更して段取時間を短縮すると、性能稼働率が向上する。",
      "イ　設備の立ち上げ時間を短縮すると、時間稼働率が低下する。",
      "ウ　チョコ停の総時間を削減すると、性能稼働率が向上する。",
      "エ　不適合率を改善すると、性能稼働率が低下する。"
    ],
    answer: 2,
    explanation: `解答：ウ\n設備総合効率に関する問題です。\nまず、以下の式を確認しておきましょう。\n設備総合効率＝時間稼働率×性能稼働率×良品率\n時間稼働率＝（負荷時間－停止時間）/負荷時間×100（％）\n性能稼働率＝（基準サイクルタイム×加工数量）/稼働時間×100（％）\n良品率＝（加工数量－不良数量）/加工数量×100（％）\n\n選択肢アですが、段取時間を短縮すると停止時間が減るため、性能稼働率ではなく、時間稼働率が向上します。したがって、不適切な記述です。\n選択肢イですが、設備の立ち上げ時間を短縮すると、停止時間が減るため時間稼働率が向上します。したがって、不適切な記述です。\n選択肢ウですが、チョコ停とは、設備がトラブルにより一時的に停止する現象です。チョコ停の総時間を削減すると、性能稼働率が向上します。したがって、適切な記述です。\n選択肢エですが、不適合率を改善すると良品率が向上します。したがって、不適切な記述です。`
  },
  {
    id: 6,
    title: "設備の故障（信頼性・保全性）",
    badge: "令和3年 第19問",
    question: "初期導入された設備AとBを240時間利用したときの稼働および故障修復について、下図のような調査結果が得られた。この2台の設備に関する記述a～cの正誤の組み合わせとして、最も適切なものを下記の解答群から選べ。",
    options: [
      "ア　ａ：正　　ｂ：正　　ｃ：誤",
      "イ　ａ：正　　ｂ：誤　　ｃ：正",
      "ウ　ａ：正　　ｂ：誤　　ｃ：誤",
      "エ　ａ：誤　　ｂ：正　　ｃ：正",
      "オ　ａ：誤　　ｂ：正　　ｃ：誤"
    ],
    answer: 1,
    explanation: `解答：イ\n設備の故障に関する出題です。設備の稼働と故障の状況を図表から読み取ります。\nMTBFやMTTRについては、経営情報システムの科目でも学習します。ただ、運営管理でも出題されることがある論点です。科目を横断して出題されても対処できるように、問題演習を通じて身につけていきましょう。\n\nでは、選択肢を見ていきましょう。\nａ（MTBFは設備Ｂのほうが長い）は正しい記述です。MTBF（平均故障間隔）とは、故障が修復されてから次の故障までの動作時間の平均値です。上記の表の通り、設備Bの方が長いです。\nｂ（MTTRは設備Ｂのほうが長い）の記述は誤りです。MTTR（平均修復時間）とは、修復に費やした時間の平均値です。上記の表の通り、設備Aの方が長いです。\nｃ（アベイラビリティは設備Ｂのほうが高い）は正しい記述です。アベイラビリティ（可用率）とは、必要とされるときに設備が使用中または運転可能である確率です。上記の表の通り、設備Bの方が高いです。\n\nよって、ａ：正　 ｂ：誤　 ｃ：正　となり、選択肢イが正解です。`
  },
  {
    id: 7,
    title: "保全活動1",
    badge: "平成27年 第18問",
    question: "保全活動に関する記述として、最も適切なものはどれか。",
    options: [
      "ア　改良保全は、設備故障の発生から修復までの時間を短縮する活動である。",
      "イ　保全活動は、予防保全、改良保全、保全予防の3つに分けられる。",
      "ウ　保全予防は、設備の計画・設計段階から、過去の保全実績等の情報を用いて不良や故障に関する事項を予測し、これらを排除するための対策を織り込む活動である。",
      "エ　予防保全は、定期保全と集中保全の2つに分けられる。"
    ],
    answer: 2,
    explanation: `解答：ウ\n保全活動の種類は、体系立てて整理できます。\n選択肢ウの記述にある通り、保全予防は設備の計画・設計段階から不良や故障を予測し、これらを排除するための対策を織り込む活動です。その他の選択肢は分類や定義に誤りがあります。`
  },
  {
    id: 8,
    title: "保全活動2",
    badge: "令和4年 第17問",
    question: "生産保全の観点から見た保全活動に関する記述として、最も適切なものはどれか。",
    options: [
      "ア　あらかじめ代替機を用意し、故障してから修理した方がコストがかからない場合は、予防保全を選択する。",
      "イ　過去に発生した故障が再発しないように改善を加える活動は、事後保全である。",
      "ウ　設備の劣化傾向について設備診断技術などを用いて管理することによって、保全の時期や修理方法などを決める予防保全の方法を状態監視保全という。",
      "エ　掃除、給油、増し締めなどの活動は、設備の劣化を防ぐために実施される改良保全である。"
    ],
    answer: 2,
    explanation: `解答：ウ\n保全活動に関する出題です。保全活動の種類と特徴について知識を問う問題です。\n保全活動は大きく分けて、設備を「維持する活動」と設備を「改善する活動」があります。設備を維持する活動には予防保全と事後保全があり、設備を改善する活動には改良保全と保全予防があります。本問では、それぞれの保全活動の目的を理解していることがポイントです。\n\n選択肢アは不適切な記述です。予防保全は、故障を未然に防ぐための活動です。故障してから修理した方がコストがかからない場合は、事後保全を選択します。\n選択肢イは不適切な記述です。事後保全は、故障が発見された後の活動です。過去に発生した故障が再発しないように改善を加える活動は、改良保全です。\n選択肢ウは適切な記述です。状態監視保全は、設備の劣化傾向を設備診断技術などによって管理し、故障に至る前の最適な時期に最善の対策を行う方法です。\n選択肢エは不適切な記述です。改良保全は、設備そのものが故障しにくくなるように改良を施すことです。設備の劣化を防ぐために実施される掃除、給油、増し締めなどの活動は予防保全です。`
  },
  {
    id: 9,
    title: "自主保全のステップ",
    badge: "平成25年 第19問",
    question: "TPM（Total Productive Maintenance）における自主保全の7つのステップを示す以下の図の空欄Ａ〜Ｃに入る語句として、最も適切なものの組み合わせを下記の解答群から選べ。",
    options: [
      "ア　Ａ：故障原因の究明 Ｂ：故障の再発防止策の策定 Ｃ：標準化",
      "イ　Ａ：故障原因の究明 Ｂ：自主保全仮基準の作成 Ｃ：保全組織の決定",
      "ウ　Ａ：初期清掃(清掃・点検) Ｂ：故障の再発防止策の策定 Ｃ：保全組織の決定",
      "エ　Ａ：初期清掃(清掃・点検) Ｂ：自主保全仮基準の作成 Ｃ：標準化"
    ],
    answer: 3,
    explanation: `解答：エ\nTPM（Total Productive Maintenance）における自主保全の実施ステップの順番が問われています。\n・段階1：劣化を防ぐ活動\n「初期清掃（清掃・点検）」、「発生源・困難箇所対策」、「自主保全の仮基準の作成」\n・段階2：劣化を測る活動\n「総点検」、「自主点検」\n・段階3：標準化と自主管理の活動\n「標準化」、「自主管理の徹底」\n\nＡについて、段階1の最初の活動で「初期清掃(清掃・点検)」となります。\nＢについて、段階1の最後の活動で行動基準となる「自主保全仮基準の作成」となります。\nＣについて、段階3の仕上げの活動の一つで「標準化」となります。\n正解はエであることが分かります。`
  },
  {
    id: 10,
    title: "生産情報システム",
    badge: "平成24年 第5問",
    question: "生産活動におけるコンピュータ支援技術に関する記述として、最も適切なものはどれか。",
    options: [
      "ア　コンピュータの内部に表現されたモデルに基づいて、生産に必要な各種情報を作成すること、およびそれに基づいて進める生産の形式は、CADと呼ばれる。",
      "イ　生産活動に関連する設備、システムの運用、管理などについて、コンピュータの支援のもとで教育または学習を行う方法は、CAIと呼ばれる。",
      "ウ　製品の形状その他の属性データからなるモデルをコンピュータ内部に作成し、解析・処理することによって進める設計は、CAEと呼ばれる。",
      "エ　製品を製造するために必要な情報をコンピュータを用いて統合的に処理し、製品、品質、製造工程などを解析評価することは、CAMと呼ばれる"
    ],
    answer: 1,
    explanation: `解答：イ\n生産情報システムに関する出題です。\n\n選択肢アについて、CADは、製品の設計をコンピュータを利用して行うシステムです。選択肢アの記述は、CAMのことを説明した内容になっています。よって不適切です。\n選択肢イについて、CAIは、Computer-Aided Instructionの略で、コンピュータを活用して教育プログラムを提供するシステムです。生産活動やシステムの運用、管理の教育にも用いられます。選択肢イは適切です。\n選択肢ウについて、CAEは、製品のシミュレーションを行うシステムです。選択肢ウは、CAD（コンピュータ支援設計）の説明です。よって不適切です。\n選択肢エについて、CAMは、モデルに基づいて生産に必要な情報を生成するシステムです。選択肢エは、CAEのことを説明した記述です。よって不適切です。`
  }
];

export default function App() {
  const [userId, setUserId] = useState("");
  const [screen, setScreen] = useState("login");
  const [isLoading, setIsLoading] = useState(false);

  const [progress, setProgress] = useState({
    progressIndex: 0,
    progressMode: "all",
    history: {},
    reviews: {}
  });

  const [mode, setMode] = useState("all");
  const [quizList, setQuizList] = useState([]);
  const [quizIndex, setQuizIndex] = useState(0);
  
  const [isAnswered, setIsAnswered] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  const [showResumeModal, setShowResumeModal] = useState(false);
  const [pendingProgress, setPendingProgress] = useState(null);

  const screenRef = useRef(screen);
  useEffect(() => {
    screenRef.current = screen;
    console.log("[Status] Screen changed to:", screen);
  }, [screen]);

  const isFirstLoad = useRef(true);
  useEffect(() => {
    isFirstLoad.current = true;
  }, [userId]);

  const handleLogin = async (e) => {
    e.preventDefault();
    const pwd = e.target.password.value.trim();
    if (!pwd) return;
    setIsLoading(true);
    try {
      await signInAnonymously(auth);
      setUserId(pwd);
    } catch (err) {
      console.error(err);
      alert("ログインエラーが発生しました。");
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!userId) return;
    const docRef = doc(db, APP_ID, userId);
    const unsubscribe = onSnapshot(docRef, (snapshot) => {
      let parsedProgress = { progressIndex: 0, progressMode: "all", history: {}, reviews: {} };
      
      if (snapshot.exists()) {
        const data = snapshot.data();
        parsedProgress = {
          progressIndex: Number(data.progressIndex || 0),
          progressMode: data.progressMode || "all",
          history: data.history || {},
          reviews: data.reviews || {}
        };
      } else {
        setDoc(docRef, parsedProgress).catch(console.error);
      }

      if (isFirstLoad.current && screenRef.current === "login") {
        isFirstLoad.current = false;
        setScreen("dashboard");
        if (parsedProgress.progressIndex > 0) {
          setPendingProgress(parsedProgress);
          setShowResumeModal(true);
        }
        setIsLoading(false);
      }
      setProgress(parsedProgress);
    }, (err) => {
      console.error(err);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [userId]);

  const saveProgressToDB = async (pIndex, pMode, pHist, pRev) => {
    if (!userId) return;
    console.log(`[DB] Saving Progress: Index=${pIndex}, Mode=${pMode}`);
    try {
      const docRef = doc(db, APP_ID, userId);
      await setDoc(docRef, {
        progressIndex: pIndex,
        progressMode: pMode,
        history: pHist,
        reviews: pRev,
        lastUpdated: new Date().toISOString()
      }, { merge: true });
      
      setProgress(prev => ({
        ...prev,
        progressIndex: pIndex,
        progressMode: pMode,
        history: pHist,
        reviews: pRev
      }));
    } catch (e) {
      console.error("Failed to save progress", e);
    }
  };

  const buildQuestionList = (selectedMode) => {
    if (selectedMode === "wrong") {
      return QUESTIONS.filter(q => progress.history?.[q.id] === false);
    } else if (selectedMode === "review") {
      return QUESTIONS.filter(q => progress.reviews?.[q.id] === true);
    }
    return QUESTIONS;
  };

  const startQuiz = (selectedMode) => {
    const list = buildQuestionList(selectedMode);
    if (list.length === 0) {
      alert("該当する問題がありません。");
      return;
    }
    setMode(selectedMode);
    setQuizList(list);
    setQuizIndex(0);
    setScreen("quiz");
    saveProgressToDB(0, selectedMode, progress.history, progress.reviews);
  };

  const handleAnswer = (optIndex) => {
    if (isAnswered) return;
    setIsAnswered(true);
    setSelectedOption(optIndex);
    
    const currentQ = quizList[quizIndex];
    if (!currentQ) return;
    const isCorrect = optIndex === currentQ.answer;
    
    const newHistory = { ...progress.history, [currentQ.id]: isCorrect };
    saveProgressToDB(quizIndex + 1, mode, newHistory, progress.reviews);
  };

  const handleNext = () => {
    if (quizIndex + 1 < quizList.length) {
      setQuizIndex(prev => prev + 1);
      setIsAnswered(false);
      setSelectedOption(null);
    } else {
      saveProgressToDB(0, "all", progress.history, progress.reviews);
      setScreen("dashboard");
      setIsAnswered(false);
      setSelectedOption(null);
    }
  };

  const toggleReview = () => {
    const currentQ = quizList[quizIndex];
    if (!currentQ) return;
    const newVal = !progress.reviews?.[currentQ.id];
    const newReviews = { ...progress.reviews, [currentQ.id]: newVal };
    saveProgressToDB(progress.progressIndex, mode, progress.history, newReviews);
  };

  // --- Screens ---
  if (screen === "login") {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-sky-500"></div>
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-indigo-500/10 rounded-2xl flex items-center justify-center border border-indigo-500/20">
              <BookOpen className="text-indigo-400" size={32} />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-white text-center mb-2">過去問セレクト演習</h1>
          <p className="text-slate-400 text-center mb-8 text-sm">3-6 運営管理（品質管理・保全）</p>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
                <User size={16}/> 合言葉（ユーザーID）
              </label>
              <input
                type="text"
                name="password"
                required
                placeholder="任意の合言葉を入力..."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
              />
              <p className="text-xs text-slate-500 mt-2">※他の端末でも同じ合言葉を入力すると進捗が同期されます。</p>
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-900/20"
            >
              {isLoading ? <RefreshCw className="animate-spin" size={20}/> : '学習をスタート'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (screen === "dashboard") {
    const answeredCount = Object.keys(progress.history || {}).length;
    const correctCount = Object.values(progress.history || {}).filter(v => v === true).length;
    
    const chartData = [
      { name: '総合進捗率', value: (answeredCount / QUESTIONS.length) * 100 },
      { name: '正答率', value: answeredCount > 0 ? (correctCount / answeredCount) * 100 : 0 },
      { name: '前半(1-5)', value: (Object.keys(progress.history || {}).filter(k => parseInt(k) <= 5).length / 5) * 100 },
      { name: '後半(6-10)', value: (Object.keys(progress.history || {}).filter(k => parseInt(k) > 5).length / 5) * 100 },
      { name: '定着度', value: answeredCount > 0 ? (correctCount / QUESTIONS.length) * 100 : 0 }
    ];

    return (
      <div className="min-h-screen bg-slate-950 p-4 md:p-8 font-sans">
        <div className="max-w-5xl mx-auto">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div>
              <h1 className="text-3xl font-bold text-white tracking-tight">ダッシュボード</h1>
              <p className="text-slate-400 mt-1 flex items-center gap-2">
                <User size={14}/> ID: <span className="text-indigo-300 font-mono">{userId}</span>
              </p>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
              <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <BarChart2 className="text-indigo-400" size={20}/> 学習ステータス
              </h2>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#475569' }} />
                    <Radar name="スコア" dataKey="value" stroke="#818cf8" fill="#6366f1" fillOpacity={0.4} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <button onClick={() => startQuiz("all")} className="group relative w-full flex items-center justify-between p-5 bg-gradient-to-br from-indigo-600 to-indigo-800 hover:from-indigo-500 hover:to-indigo-700 text-white rounded-2xl shadow-lg border border-indigo-500/50 transition-all overflow-hidden">
                <div className="relative z-10 flex flex-col items-start">
                  <span className="font-bold text-lg">すべての問題</span>
                  <span className="text-indigo-200 text-sm">全 {QUESTIONS.length} 問</span>
                </div>
                <ChevronRight className="relative z-10 group-hover:translate-x-1 transition-transform" />
                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
              </button>

              <button onClick={() => startQuiz("wrong")} className="group relative w-full flex items-center justify-between p-5 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 text-white rounded-2xl transition-all overflow-hidden">
                <div className="flex flex-col items-start">
                  <span className="font-bold text-lg text-rose-400">不正解の問題</span>
                  <span className="text-slate-400 text-sm">{QUESTIONS.filter(q => progress.history?.[q.id] === false).length} 問該当</span>
                </div>
                <ChevronRight className="group-hover:translate-x-1 transition-transform text-slate-500" />
              </button>

              <button onClick={() => startQuiz("review")} className="group relative w-full flex items-center justify-between p-5 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 text-white rounded-2xl transition-all overflow-hidden">
                <div className="flex flex-col items-start">
                  <span className="font-bold text-lg text-amber-400">要復習の問題</span>
                  <span className="text-slate-400 text-sm">{QUESTIONS.filter(q => progress.reviews?.[q.id] === true).length} 問該当</span>
                </div>
                <ChevronRight className="group-hover:translate-x-1 transition-transform text-slate-500" />
              </button>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl mb-8">
            <h2 className="text-lg font-bold text-white mb-6">全問学習履歴</h2>
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-3">
              {QUESTIONS.map(q => {
                const isCorrect = progress.history?.[q.id];
                let bgClass = "bg-slate-950 border-slate-800 text-slate-600"; 
                if (isCorrect === true) bgClass = "bg-emerald-500/20 border-emerald-500/50 text-emerald-400 font-bold shadow-[0_0_10px_rgba(16,185,129,0.1)]";
                if (isCorrect === false) bgClass = "bg-rose-500/20 border-rose-500/50 text-rose-400 font-bold shadow-[0_0_10px_rgba(244,63,94,0.1)]";
                
                return (
                  <div key={q.id} className={`aspect-square rounded-xl border flex flex-col items-center justify-center relative transition-all ${bgClass}`}>
                    <span className="text-sm">{q.id}</span>
                    {progress.reviews?.[q.id] && (
                      <div className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-amber-500 rounded-full border-2 border-slate-900 shadow-sm flex items-center justify-center">
                        <Check size={8} className="text-slate-900" strokeWidth={4}/>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Resume Modal */}
        {showResumeModal && pendingProgress && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-3xl p-8 max-w-sm w-full shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-rose-500"></div>
              <h3 className="text-2xl font-bold text-white mb-4">再開しますか？</h3>
              <p className="text-slate-300 mb-8 leading-relaxed">
                前回は<span className="text-white font-bold px-1">【問題 {pendingProgress.progressIndex}】</span>まで進んでいます。中断したモード（{pendingProgress.progressMode}）の続きから再開しますか？
              </p>
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMode(pendingProgress.progressMode);
                    const list = buildQuestionList(pendingProgress.progressMode);
                    if (pendingProgress.progressIndex >= list.length) {
                      saveProgressToDB(0, "all", progress.history, progress.reviews);
                      setShowResumeModal(false);
                      return;
                    }
                    setQuizList(list);
                    setQuizIndex(pendingProgress.progressIndex);
                    setShowResumeModal(false);
                    setScreen("quiz");
                  }}
                  className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all shadow-lg"
                >
                  続きから再開する
                </button>
                <button
                  onClick={() => {
                    setShowResumeModal(false);
                    saveProgressToDB(0, "all", progress.history, progress.reviews);
                  }}
                  className="w-full py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-bold transition-all"
                >
                  最初から始める
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (screen === "quiz") {
    const currentQ = quizList[quizIndex];
    if (!currentQ) return <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">Loading...</div>;

    return (
      <div className="min-h-screen bg-slate-950 font-sans pb-20">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <button 
              onClick={() => { 
                setScreen("dashboard"); 
                saveProgressToDB(quizIndex, mode, progress.history, progress.reviews); 
              }} 
              className="text-slate-400 hover:text-white flex items-center gap-2 font-medium transition-colors px-3 py-2 -ml-3 rounded-lg hover:bg-slate-900"
            >
              <Home size={18}/> ホームへ戻る
            </button>
            <div className="text-indigo-300 font-bold text-sm bg-indigo-500/10 px-4 py-1.5 rounded-full border border-indigo-500/20 shadow-inner tracking-wide">
              {currentQ.badge}
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-10 shadow-2xl mb-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-sky-500"></div>
            
            <div className="flex justify-between items-start mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-slate-100 flex-1 leading-relaxed">
                <span className="text-indigo-400 mr-4 font-black">Q{quizIndex + 1}.</span>
                {currentQ.question}
              </h2>
            </div>
            
            {renderQuestionDiagram(currentQ.id)}

            <div className="space-y-4 mt-10">
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrectOption = currentQ.answer === idx;
                
                let btnClass = "w-full text-left p-5 rounded-2xl border-2 transition-all font-medium text-slate-200 text-base md:text-lg leading-relaxed shadow-sm ";
                if (!isAnswered) {
                  btnClass += "border-slate-700 bg-slate-800/40 hover:bg-slate-800 hover:border-slate-500 hover:-translate-y-0.5 active:translate-y-0";
                } else {
                  if (isCorrectOption) {
                    btnClass += "border-emerald-500 bg-emerald-500/10 text-emerald-100 shadow-[0_0_15px_rgba(16,185,129,0.15)]";
                  } else if (isSelected) {
                    btnClass += "border-rose-500 bg-rose-500/10 text-rose-100 shadow-[0_0_15px_rgba(244,63,94,0.15)]";
                  } else {
                    btnClass += "border-slate-800 bg-slate-900/50 opacity-40";
                  }
                }

                return (
                  <button key={idx} disabled={isAnswered} onClick={() => handleAnswer(idx)} className={btnClass}>
                    <div className="flex items-center justify-between gap-4">
                       <span className="flex-1">{opt}</span>
                       {isAnswered && isCorrectOption && <Check className="text-emerald-500 shrink-0" size={28}/>}
                       {isAnswered && isSelected && !isCorrectOption && <X className="text-rose-500 shrink-0" size={28}/>}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {isAnswered && (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-10 shadow-2xl animate-in slide-in-from-bottom-8 fade-in duration-500">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8 border-b border-slate-800 pb-6">
                <div className="flex items-center gap-3">
                  {selectedOption === currentQ.answer ? (
                    <div className="flex items-center gap-3 text-emerald-400 font-black text-3xl tracking-tight">
                      <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center">
                        <Check size={28} strokeWidth={3} />
                      </div>
                      正解！
                    </div>
                  ) : (
                    <div className="flex items-center gap-3 text-rose-400 font-black text-3xl tracking-tight">
                      <div className="w-10 h-10 bg-rose-500/20 rounded-full flex items-center justify-center">
                        <X size={28} strokeWidth={3} />
                      </div>
                      不正解...
                    </div>
                  )}
                </div>
                
                <label className="flex items-center gap-3 cursor-pointer group bg-slate-950 p-3 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors w-fit">
                  <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all ${progress.reviews?.[currentQ.id] ? 'bg-amber-500 border-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.3)]' : 'bg-slate-800 border-slate-600 group-hover:border-amber-500'}`}>
                    {progress.reviews?.[currentQ.id] && <Check size={16} className="text-slate-950 font-bold" strokeWidth={4} />}
                  </div>
                  <span className="text-slate-300 group-hover:text-amber-400 transition-colors font-bold text-sm">要復習に登録</span>
                  <input type="checkbox" className="hidden" checked={progress.reviews?.[currentQ.id] || false} onChange={toggleReview} />
                </label>
              </div>
              
              <div className="text-slate-300 whitespace-pre-wrap leading-loose font-medium text-[15px]">
                {currentQ.explanation}
              </div>
              
              {renderExplanationDiagram(currentQ.id)}

              <button 
                onClick={handleNext} 
                className="mt-10 w-full py-4 bg-gradient-to-r from-indigo-600 to-sky-600 hover:from-indigo-500 hover:to-sky-500 text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg shadow-indigo-900/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                {quizIndex + 1 < quizList.length ? '次の問題へ進む' : 'ダッシュボードへ戻る'} <ArrowRight size={22} />
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
}