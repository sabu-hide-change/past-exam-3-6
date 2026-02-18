// npm install lucide-react recharts

import React, { useState, useEffect, useMemo } from 'react';
import { 
  BookOpen, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  RotateCcw, 
  Home, 
  Play, 
  Check, 
  X, 
  List, 
  Trash2,
  ChevronRight 
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

// -----------------------------------------------------------------------------
// データ定義 (問題集の内容)
// -----------------------------------------------------------------------------

const PROBLEMS = [
  {
    id: 1,
    year: "令和元年 第11問",
    title: "QC7つ道具",
    question: "QC7つ道具に関する記述として、最も適切なものはどれか。",
    options: [
      "管理図は、2つの対になったデータをXY軸上に表した図である。",
      "特性要因図は、原因と結果の関係を魚の骨のように表した図である。",
      "パレート図は、不適合の原因を発生件数の昇順に並べた図である。",
      "ヒストグラムは、時系列データを折れ線グラフで表した図である。"
    ],
    answerIndex: 1, // イ
    explanation: (
      <div className="space-y-4">
        <p><strong>正解：イ</strong></p>
        <p>本問は、QC7つ道具の定義に関する問題です。</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>ア：不適切</strong><br/>
            管理図は、時系列の変化を折れ線グラフで表し、管理限界線（UCL/LCL）を用いて工程が安定状態にあるかを判断する図です。「2つの対になったデータをXY軸上」に表すのは「散布図」です。
          </li>
          <li>
            <strong>イ：適切</strong><br/>
            特性要因図は、結果（特性）に対して、どのような要因が影響しているかを系統的に整理した図です。その形状から「フィッシュボーン・ダイアグラム（魚の骨図）」とも呼ばれます。
          </li>
          <li>
            <strong>ウ：不適切</strong><br/>
            パレート図は、データを項目別に分類して大きさの順（降順）に並べた棒グラフと、その累積構成比を表す折れ線グラフを組み合わせた図です。「昇順」ではありません。
          </li>
          <li>
            <strong>エ：不適切</strong><br/>
            ヒストグラムは、データのばらつきの分布状態を見るために、度数分布表を柱状グラフ（棒グラフ）で表したものです。「時系列データを折れ線グラフ」ではありません。
          </li>
        </ul>
      </div>
    )
  },
  {
    id: 2,
    year: "令和4年 第11問",
    title: "QC7つ道具と新QC7つ道具",
    question: "QC7つ道具と新QC7つ道具に関する記述として、最も適切なものはどれか。",
    options: [
      "管理図は、時系列データをヒストグラムで表した図である。",
      "散布図は、不具合を原因別に集計し、件数が多い順に並べた図である。",
      "特性要因図は、原因と結果、目的と手段などが複雑に絡み合った問題の因果関係を表した図である。",
      "パレート図は、項目別に層別して出現頻度の高い順に並べるとともに、累積和を表した図である。",
      "連関図は、原因と結果の関係を魚の骨のように表した図である。"
    ],
    answerIndex: 3, // エ
    explanation: (
      <div className="space-y-4">
        <p><strong>正解：エ</strong></p>
        <div className="bg-gray-100 p-3 rounded text-sm">
          <p className="font-bold">参考：ツールの分類</p>
          <ul className="list-disc pl-5">
            <li><strong>QC7つ道具(数値データ分析):</strong> パレート図、特性要因図、グラフ、管理図、チェックシート、散布図、ヒストグラム</li>
            <li><strong>新QC7つ道具(言語データ整理):</strong> 親和図法、連関図法、系統図法、マトリックス図法、アローダイアグラム法、PDPC法、マトリックスデータ解析法</li>
          </ul>
        </div>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>ア：不適切</strong> 管理図は折れ線グラフです。</li>
          <li><strong>イ：不適切</strong> 散布図は2変数の相関を見るXYプロットです。記述はパレート図の内容に近いです。</li>
          <li><strong>ウ：不適切</strong> 記述は「連関図法」の説明です。特性要因図は要因を整理するもので、複雑に絡み合った因果関係（ループなど）までは表現しません。</li>
          <li><strong>エ：適切</strong> パレート図の定義通りです。ABC分析などに用いられます。</li>
          <li><strong>オ：不適切</strong> 魚の骨のように表すのは「特性要因図」です。</li>
        </ul>
      </div>
    )
  },
  {
    id: 3,
    year: "平成25年 第5問",
    title: "設計・製造段階における品質",
    question: "設計・製造段階における品質に関する記述として、最も適切なものはどれか。",
    options: [
      "製造品質は、製造段階で責任を持つべき品質であり、｢ねらいの品質｣と呼ばれている。",
      "設計品質は、品質特性に対する品質目標であり、｢できばえの品質｣と呼ばれている。",
      "代用特性は、品質特性を直接測定することが困難な場合に、その代わりとして用いられる特性である。",
      "品質特性は、顧客の要求をそのまま表現した特性であり、製品価格もその1つである。"
    ],
    answerIndex: 2, // ウ
    explanation: (
      <div className="space-y-4">
        <p><strong>正解：ウ</strong></p>
        <table className="min-w-full border text-sm">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-1">用語</th>
              <th className="border p-1">別名</th>
              <th className="border p-1">説明</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-1 font-bold">設計品質</td>
              <td className="border p-1">ねらいの品質</td>
              <td className="border p-1">顧客の要求を満たすために目標として設定した品質。</td>
            </tr>
            <tr>
              <td className="border p-1 font-bold">製造品質</td>
              <td className="border p-1">できばえの品質</td>
              <td className="border p-1">製造段階で結果として実現された品質（適合の品質）。</td>
            </tr>
          </tbody>
        </table>
        <ul className="list-disc pl-5 space-y-2 mt-2">
          <li><strong>ア・イ：不適切</strong> 「設計＝ねらい」「製造＝できばえ」という組み合わせが逆になっています。</li>
          <li><strong>ウ：適切</strong> 真の特性（顧客が求める抽象的な要求など）を測定可能な物理的・化学的特性に置き換えたものを「代用特性」と呼びます。</li>
          <li><strong>エ：不適切</strong> 品質特性は製品が持つ性質のことです。製品価格は対価であり、品質特性そのものではありません。</li>
        </ul>
      </div>
    )
  },
  {
    id: 4,
    year: "平成25年 第13問",
    title: "TQMの3つの原則",
    question: "TQM（総合的品質管理）の3つの原則のうち、｢②手段に関する原則｣に当てはまるものの組み合わせとして、最も適切なものはどれか。",
    options: [
      "源流管理、再発防止、事実に基づく管理。",
      "潜在トラブルの顕在化、QCD結果に基づく管理、教育・訓練の重視。",
      "品質第一、重点志向、標準化。",
      "マーケットイン、プロセス重視、未然防止。"
    ],
    answerIndex: 0, // ア
    explanation: (
      <div className="space-y-4">
        <p><strong>正解：ア</strong></p>
        <p>TQMの原則は以下のように分類されます。</p>
        <div className="border rounded p-2 text-sm bg-gray-50">
          <p className="font-bold text-blue-600">① 目的に関する原則（顧客視点）</p>
          <p className="pl-4">品質第一、マーケットイン、後工程はお客様</p>
          
          <p className="font-bold text-green-600 mt-2">② 手段に関する原則（手法・管理）</p>
          <p className="pl-4">プロセス重視、事実に基づく管理、再発防止、未然防止、源流管理、標準化、重点志向 など</p>
          
          <p className="font-bold text-orange-600 mt-2">③ 組織運営に関する原則（人）</p>
          <p className="pl-4">人間性尊重、教育・訓練の重視、全員参加、リーダーシップ</p>
        </div>
        <ul className="list-disc pl-5 space-y-2 mt-2">
          <li><strong>ア：適切</strong> 全て「手段」に関するものです。</li>
          <li><strong>イ：不適切</strong> 「教育・訓練」は組織運営（人）に関する原則です。</li>
          <li><strong>ウ：不適切</strong> 「品質第一」は目的に関する原則です。</li>
          <li><strong>エ：不適切</strong> 「マーケットイン」は目的に関する原則です。</li>
        </ul>
      </div>
    )
  },
  {
    id: 5,
    year: "令和2年 第20問",
    title: "設備総合効率",
    question: "設備総合効率に関する記述として、最も適切なものはどれか。",
    options: [
      "作業方法を変更して段取時間を短縮すると、性能稼働率が向上する。",
      "設備の立ち上げ時間を短縮すると、時間稼働率が低下する。",
      "チョコ停の総時間を削減すると、性能稼働率が向上する。",
      "不適合率を改善すると、性能稼働率が低下する。"
    ],
    answerIndex: 2, // ウ
    explanation: (
      <div className="space-y-4">
        <p><strong>正解：ウ</strong></p>
        <p className="text-sm bg-blue-50 p-2 rounded border border-blue-200">
          <strong>計算式:</strong><br/>
          設備総合効率 ＝ 時間稼働率 × 性能稼働率 × 良品率<br/>
          ・時間稼働率 ＝ (負荷時間 － 停止時間) ÷ 負荷時間<br/>
          ・性能稼働率 ＝ (基準サイクルタイム × 加工数量) ÷ 稼働時間<br/>
          ・良品率 ＝ (加工数量 － 不良数量) ÷ 加工数量
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>ア：不適切</strong> 段取時間の短縮は「停止時間」を減らすため、「時間稼働率」が向上します。</li>
          <li><strong>イ：不適切</strong> 立ち上げ時間の短縮も「停止時間」を減らすため、「時間稼働率」が向上（低下ではない）します。</li>
          <li><strong>ウ：適切</strong> 「チョコ停」は短時間の停止ですが、これは稼働時間に含まれる（または性能低下とみなされる）ことが多く、チョコ停や空転を減らすことは実質的なスピード稼働率や純稼働率（＝性能稼働率）の向上に寄与します。</li>
          <li><strong>エ：不適切</strong> 不適合率（不良率）の改善は「良品率」を向上させます。</li>
        </ul>
      </div>
    )
  },
  {
    id: 6,
    year: "令和3年 第19問",
    title: "設備の故障（信頼性・保全性）",
    question: (
      <div className="space-y-4">
        <p>初期導入された設備AとBを240時間利用したときの稼働および故障修復について、下図のような調査結果が得られた。</p>
        
        {/* 簡易ガントチャートの再現 */}
        <div className="border p-2 bg-white text-xs">
          <div className="flex border-b mb-1">
            <div className="w-16 font-bold">設備A</div>
            <div className="flex-1 flex text-center text-white relative h-6">
              <div className="w-[16.6%] bg-blue-500 flex items-center justify-center">稼働(40)</div>
              <div className="w-[12.5%] bg-red-400 flex items-center justify-center">修復(30)</div>
              <div className="w-[20.8%] bg-blue-500 flex items-center justify-center">稼働(50)</div>
              <div className="w-[4.2%] bg-red-400"></div>{/* 修復10 */}
              <div className="w-[20.8%] bg-blue-500 flex items-center justify-center">稼働(50)</div>
              <div className="w-[8.3%] bg-red-400"></div>{/* 修復20 */}
              <div className="w-[16.6%] bg-blue-500 flex items-center justify-center">稼働(40)</div>
            </div>
          </div>
          <div className="flex">
            <div className="w-16 font-bold">設備B</div>
            <div className="flex-1 flex text-center text-white relative h-6">
              <div className="w-[8.3%] bg-blue-500"></div>{/* 稼働20 */}
              <div className="w-[4.2%] bg-red-400"></div>{/* 修復10 */}
              <div className="w-[20.8%] bg-blue-500 flex items-center justify-center">稼働(50)</div>
              <div className="w-[4.2%] bg-red-400"></div>{/* 修復10 */}
              <div className="w-[33.3%] bg-blue-500 flex items-center justify-center">稼働(80)</div>
              <div className="w-[8.3%] bg-red-400"></div>{/* 修復20 */}
              <div className="w-[20.8%] bg-blue-500 flex items-center justify-center">稼働(50)</div>
            </div>
          </div>
          <div className="mt-1 text-gray-500 text-right">※青：稼働、赤：修復</div>
        </div>

        <p>この2台の設備に関する記述a～cの正誤の組み合わせとして、最も適切なものはどれか。</p>
        <ul className="list-inside pl-4">
          <li>a：MTBF（平均故障間隔）は設備Bのほうが長い。</li>
          <li>b：MTTR（平均修復時間）は設備Bのほうが長い。</li>
          <li>c：アベイラビリティ（可用率）は設備Bのほうが高い。</li>
        </ul>
      </div>
    ),
    options: [
      "a：正　　b：正　　c：誤",
      "a：正　　b：誤　　c：正",
      "a：正　　b：誤　　c：誤",
      "a：誤　　b：正　　c：正",
      "a：誤　　b：正　　c：誤"
    ],
    answerIndex: 1, // イ (正・誤・正)
    explanation: (
      <div className="space-y-4">
        <p><strong>正解：イ</strong></p>
        <p>各指標の計算結果は以下の通りです。</p>
        <table className="min-w-full text-sm border collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-1">項目</th>
              <th className="border p-1">設備A</th>
              <th className="border p-1">設備B</th>
              <th className="border p-1">判定</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-1">総稼働時間</td>
              <td className="border p-1">180h</td>
              <td className="border p-1">200h</td>
              <td className="border p-1">-</td>
            </tr>
            <tr>
              <td className="border p-1">総修復時間</td>
              <td className="border p-1">60h</td>
              <td className="border p-1">40h</td>
              <td className="border p-1">-</td>
            </tr>
            <tr>
              <td className="border p-1">故障回数</td>
              <td className="border p-1">3回</td>
              <td className="border p-1">3回</td>
              <td className="border p-1">-</td>
            </tr>
            <tr className="bg-blue-50">
              <td className="border p-1 font-bold">MTBF (稼働/回数)</td>
              <td className="border p-1">60h</td>
              <td className="border p-1">66.7h</td>
              <td className="border p-1 text-red-600 font-bold">a: 正 (Bが長い)</td>
            </tr>
            <tr className="bg-red-50">
              <td className="border p-1 font-bold">MTTR (修復/回数)</td>
              <td className="border p-1">20h</td>
              <td className="border p-1">13.3h</td>
              <td className="border p-1 text-red-600 font-bold">b: 誤 (Aが長い)</td>
            </tr>
            <tr className="bg-green-50">
              <td className="border p-1 font-bold">可用率 (稼働/全体)</td>
              <td className="border p-1">75.0%</td>
              <td className="border p-1">83.3%</td>
              <td className="border p-1 text-red-600 font-bold">c: 正 (Bが高い)</td>
            </tr>
          </tbody>
        </table>
      </div>
    )
  },
  {
    id: 7,
    year: "平成27年 第18問",
    title: "保全活動1",
    question: "保全活動に関する記述として、最も適切なものはどれか。",
    options: [
      "改良保全は、設備故障の発生から修復までの時間を短縮する活動である。",
      "保全活動は、予防保全、改良保全、保全予防の3つに分けられる。",
      "保全予防は、設備の計画・設計段階から、過去の保全実績等の情報を用いて不良や故障に関する事項を予測し、これらを排除するための対策を織り込む活動である。",
      "予防保全は、定期保全と集中保全の2つに分けられる。"
    ],
    answerIndex: 2, // ウ
    explanation: (
      <div className="space-y-4">
        <p><strong>正解：ウ</strong></p>
        <div className="bg-gray-50 p-3 rounded">
          <p className="font-bold border-b mb-2">保全活動の体系</p>
          <ul className="pl-4 border-l-2 border-blue-400 space-y-1">
            <li>
              <strong>維持活動</strong>
              <ul className="pl-4 list-disc text-gray-700">
                <li>予防保全 (定期保全、予知保全)</li>
                <li>事後保全</li>
              </ul>
            </li>
            <li className="mt-2">
              <strong>改善活動</strong>
              <ul className="pl-4 list-disc text-gray-700">
                <li>改良保全 (故障しにくいように設備を改良)</li>
                <li>保全予防 (設計段階から保全不要を目指す)</li>
              </ul>
            </li>
          </ul>
        </div>
        <ul className="list-disc pl-5 space-y-2 mt-2">
          <li><strong>ア：不適切</strong> 改良保全は設備の体質改善（寿命延長、信頼性向上）を図るものです。記述は保全性の向上などに近いです。</li>
          <li><strong>イ：不適切</strong> 保全活動は「維持活動（予防・事後）」と「改善活動（改良・保全予防）」に大別されます。</li>
          <li><strong>ウ：適切</strong> 保全予防（MP: Maintenance Prevention）の定義です。</li>
          <li><strong>エ：不適切</strong> 予防保全は「定期保全」と「予知保全」に分けられます。「集中保全」という分類はありません。</li>
        </ul>
      </div>
    )
  },
  {
    id: 8,
    year: "令和4年 第17問",
    title: "保全活動2",
    question: "生産保全の観点から見た保全活動に関する記述として、最も適切なものはどれか。",
    options: [
      "あらかじめ代替機を用意し、故障してから修理した方がコストがかからない場合は、予防保全を選択する。",
      "過去に発生した故障が再発しないように改善を加える活動は、事後保全である。",
      "設備の劣化傾向について設備診断技術などを用いて管理することによって、保全の時期や修理方法などを決める予防保全の方法を状態監視保全という。",
      "掃除、給油、増し締めなどの活動は、設備の劣化を防ぐために実施される改良保全である。"
    ],
    answerIndex: 2, // ウ
    explanation: (
      <div className="space-y-4">
        <p><strong>正解：ウ</strong></p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>ア：不適切</strong> 故障してから修理する方が経済的な場合に選択するのは「事後保全」です。</li>
          <li><strong>イ：不適切</strong> 再発しないように設備自体に改善を加えるのは「改良保全」です。事後保全は単に修理することです。</li>
          <li><strong>ウ：適切</strong> 状態監視保全（予知保全）の説明です。CBM (Condition Based Maintenance) とも呼ばれます。</li>
          <li><strong>エ：不適切</strong> 掃除・給油・増し締め（日常保全）は、設備の維持を目的とした「予防保全」の一部です。「改良保全」は設備のスペック自体を変えるような活動です。</li>
        </ul>
      </div>
    )
  },
  {
    id: 9,
    year: "平成25年 第19問",
    title: "自主保全のステップ",
    question: "TPM（Total Productive Maintenance）における自主保全の7つのステップを示す以下の図の空欄Ａ〜Ｃに入る語句として、最も適切なものの組み合わせを選べ。\n\n1. ( A )\n2. 発生源･困難個所対策\n3. ( B )\n4. 総点検\n5. 自主点検\n6. ( C )\n7. 自主管理の徹底",
    options: [
      "Ａ：故障原因の究明　Ｂ：故障の再発防止策の策定　Ｃ：標準化",
      "Ａ：故障原因の究明　Ｂ：自主保全仮基準の作成　Ｃ：保全組織の決定",
      "Ａ：初期清掃(清掃・点検)　Ｂ：故障の再発防止策の策定　Ｃ：保全組織の決定",
      "Ａ：初期清掃(清掃・点検)　Ｂ：自主保全仮基準の作成　Ｃ：標準化"
    ],
    answerIndex: 3, // エ
    explanation: (
      <div className="space-y-4">
        <p><strong>正解：エ</strong></p>
        <p>TPM自主保全の7ステップは以下の通りです。基本として必ず覚えましょう。</p>
        <ol className="list-decimal pl-5 bg-white border p-3 rounded shadow-sm">
          <li className="font-bold text-red-600">初期清掃 (A)</li>
          <li>発生源・困難個所対策</li>
          <li className="font-bold text-red-600">自主保全仮基準の作成 (B)</li>
          <li>総点検</li>
          <li>自主点検</li>
          <li className="font-bold text-red-600">標準化 (C)</li>
          <li>自主管理の徹底</li>
        </ol>
        <p>「清掃は点検なり」という思想から、ステップ1は初期清掃から始まります。</p>
      </div>
    )
  },
  {
    id: 10,
    year: "平成24年 第5問",
    title: "生産情報システム",
    question: "生産活動におけるコンピュータ支援技術に関する記述として、最も適切なものはどれか。",
    options: [
      "コンピュータの内部に表現されたモデルに基づいて、生産に必要な各種情報を作成すること、およびそれに基づいて進める生産の形式は、CADと呼ばれる。",
      "生産活動に関連する設備、システムの運用、管理などについて、コンピュータの支援のもとで教育または学習を行う方法は、CAIと呼ばれる。",
      "製品の形状その他の属性データからなるモデルをコンピュータ内部に作成し、解析・処理することによって進める設計は、CAEと呼ばれる。",
      "製品を製造するために必要な情報をコンピュータを用いて統合的に処理し、製品、品質、製造工程などを解析評価することは、CAMと呼ばれる"
    ],
    answerIndex: 1, // イ
    explanation: (
      <div className="space-y-4">
        <p><strong>正解：イ</strong></p>
        <p>各用語の定義は以下の通りです。</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>ア：不適切</strong> 生産に必要な情報作成や生産形式は「CAM (Computer Aided Manufacturing)」の説明です。CADは設計です。</li>
          <li><strong>イ：適切</strong> CAI (Computer Aided Instruction) は、コンピュータ支援教育のことです。</li>
          <li><strong>ウ：不適切</strong> コンピュータ上で設計を行うのは「CAD (Computer Aided Design)」です。CAEは解析・シミュレーションです。</li>
          <li><strong>エ：不適切</strong> 解析評価を行うのは「CAE (Computer Aided Engineering)」です。</li>
        </ul>
      </div>
    )
  }
];

// -----------------------------------------------------------------------------
// メインコンポーネント
// -----------------------------------------------------------------------------

const App = () => {
  const [currentMode, setCurrentMode] = useState('menu'); // menu, quiz, history
  const [questionQueue, setQuestionQueue] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userHistory, setUserHistory] = useState({}); // { [id]: { isCorrect: boolean, lastAnswered: timestamp } }
  const [reviewList, setReviewList] = useState([]); // [id, id, ...]
  
  // クイズ状態
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  // ---------------------------------------------------------------------------
  // データの永続化
  // ---------------------------------------------------------------------------
  useEffect(() => {
    try {
      const savedHistory = localStorage.getItem('quizHistory');
      const savedReview = localStorage.getItem('quizReview');
      if (savedHistory) setUserHistory(JSON.parse(savedHistory));
      if (savedReview) setReviewList(JSON.parse(savedReview));
      console.log("Loaded data from storage");
    } catch (e) {
      console.error("Failed to load local storage", e);
      setUserHistory({});
      setReviewList([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('quizHistory', JSON.stringify(userHistory));
  }, [userHistory]);

  useEffect(() => {
    localStorage.setItem('quizReview', JSON.stringify(reviewList));
  }, [reviewList]);

  // ---------------------------------------------------------------------------
  // ロジック
  // ---------------------------------------------------------------------------

  const startQuiz = (mode) => {
    let queue = [];
    if (mode === 'all') {
      queue = PROBLEMS.map(p => p.id);
    } else if (mode === 'wrong') {
      queue = PROBLEMS.filter(p => {
        const h = userHistory[p.id];
        return h && !h.isCorrect;
      }).map(p => p.id);
    } else if (mode === 'review') {
      queue = reviewList;
    }

    if (queue.length === 0) {
      alert("該当する問題がありません。");
      return;
    }

    // シャッフルしたい場合はここで queue をランダムソート
    setQuestionQueue(queue);
    setCurrentIndex(0);
    resetQuestionState();
    setCurrentMode('quiz');
    console.log(`Started quiz mode: ${mode}, Questions: ${queue.length}`);
  };

  const resetQuestionState = () => {
    setSelectedOption(null);
    setIsAnswered(false);
  };

  const handleAnswer = (optionIndex) => {
    if (isAnswered) return;
    
    setSelectedOption(optionIndex);
    setIsAnswered(true);

    const currentProblem = PROBLEMS.find(p => p.id === questionQueue[currentIndex]);
    const isCorrect = optionIndex === currentProblem.answerIndex;

    // 履歴更新
    setUserHistory(prev => ({
      ...prev,
      [currentProblem.id]: {
        isCorrect,
        lastAnswered: Date.now()
      }
    }));
  };

  const nextQuestion = () => {
    if (currentIndex < questionQueue.length - 1) {
      setCurrentIndex(prev => prev + 1);
      resetQuestionState();
    } else {
      setCurrentMode('menu'); // 終了したらメニューへ
    }
  };

  const toggleReview = (id) => {
    setReviewList(prev => {
      if (prev.includes(id)) return prev.filter(item => item !== id);
      return [...prev, id];
    });
  };

  // ---------------------------------------------------------------------------
  // UI コンポーネント
  // ---------------------------------------------------------------------------

  const CurrentProblem = useMemo(() => {
    return PROBLEMS.find(p => p.id === questionQueue[currentIndex]);
  }, [questionQueue, currentIndex]);

  const StatsChart = () => {
    const total = PROBLEMS.length;
    const answered = Object.keys(userHistory).length;
    const correct = Object.values(userHistory).filter(h => h.isCorrect).length;
    
    const data = [
      { name: '正解', value: correct, color: '#4ade80' }, // green-400
      { name: '不正解', value: answered - correct, color: '#f87171' }, // red-400
      { name: '未回答', value: total - answered, color: '#e5e7eb' }, // gray-200
    ];

    return (
      <div className="h-48 w-full flex flex-col items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={60}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend verticalAlign="bottom" height={36}/>
          </PieChart>
        </ResponsiveContainer>
        <div className="text-sm text-gray-500 mt-2">
          進捗: {Math.round((answered / total) * 100)}% ({answered}/{total})
        </div>
      </div>
    );
  };

  // ---------------------------------------------------------------------------
  // 画面レンダリング
  // ---------------------------------------------------------------------------

  if (currentMode === 'menu') {
    return (
      <div className="min-h-screen bg-gray-50 p-4 font-sans text-gray-800">
        <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden p-6">
          <div className="flex items-center space-x-2 mb-6 border-b pb-4">
            <BookOpen className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-800">生産管理 過去問演習</h1>
          </div>

          <StatsChart />

          <div className="space-y-3 mt-6">
            <button 
              onClick={() => startQuiz('all')}
              className="w-full flex items-center justify-between p-4 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
            >
              <span className="flex items-center font-bold"><Play className="w-5 h-5 mr-2" /> すべての問題に挑戦</span>
              <span className="bg-blue-500 px-2 py-1 rounded text-xs">{PROBLEMS.length}問</span>
            </button>

            <button 
              onClick={() => startQuiz('wrong')}
              className="w-full flex items-center justify-between p-4 bg-red-100 text-red-700 rounded-lg shadow hover:bg-red-200 transition"
            >
              <span className="flex items-center font-bold"><AlertTriangle className="w-5 h-5 mr-2" /> 前回不正解のみ</span>
              <span className="bg-red-200 px-2 py-1 rounded text-xs">
                {PROBLEMS.filter(p => {
                   const h = userHistory[p.id];
                   return h && !h.isCorrect;
                }).length}問
              </span>
            </button>

            <button 
              onClick={() => startQuiz('review')}
              className="w-full flex items-center justify-between p-4 bg-yellow-100 text-yellow-800 rounded-lg shadow hover:bg-yellow-200 transition"
            >
              <span className="flex items-center font-bold"><CheckCircle className="w-5 h-5 mr-2" /> 要復習リスト</span>
              <span className="bg-yellow-200 px-2 py-1 rounded text-xs">{reviewList.length}問</span>
            </button>

            <button 
              onClick={() => setCurrentMode('history')}
              className="w-full flex items-center justify-between p-4 bg-gray-100 text-gray-700 rounded-lg shadow hover:bg-gray-200 transition"
            >
              <span className="flex items-center font-bold"><List className="w-5 h-5 mr-2" /> 履歴・一覧</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (currentMode === 'history') {
    return (
      <div className="min-h-screen bg-gray-50 p-4 font-sans text-gray-800">
        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold flex items-center"><List className="mr-2" /> 問題一覧</h2>
            <button onClick={() => setCurrentMode('menu')} className="bg-gray-200 p-2 rounded-full hover:bg-gray-300">
              <Home className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-2">
            {PROBLEMS.map(p => {
              const hist = userHistory[p.id];
              const isReviewed = reviewList.includes(p.id);
              return (
                <div key={p.id} className="border rounded p-3 flex items-center justify-between bg-white hover:bg-gray-50">
                  <div className="flex-1">
                    <div className="text-xs text-gray-500 mb-1">{p.year}</div>
                    <div className="text-sm font-medium line-clamp-1">{p.title}</div>
                  </div>
                  <div className="flex items-center space-x-3">
                    {hist ? (
                      hist.isCorrect ? 
                        <span className="text-green-500 flex items-center text-xs font-bold"><Check className="w-4 h-4 mr-1"/>正解</span> : 
                        <span className="text-red-500 flex items-center text-xs font-bold"><X className="w-4 h-4 mr-1"/>不正解</span>
                    ) : (
                      <span className="text-gray-400 text-xs">-</span>
                    )}
                    <button 
                      onClick={() => toggleReview(p.id)}
                      className={`p-2 rounded-full ${isReviewed ? 'text-yellow-500 bg-yellow-50' : 'text-gray-300'}`}
                    >
                      <CheckCircle className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          
          <div className="mt-6 text-center">
             <button 
               onClick={() => {
                 if(window.confirm("履歴を全て削除しますか？")) {
                   setUserHistory({});
                   setReviewList([]);
                 }
               }}
               className="text-red-500 text-sm flex items-center justify-center mx-auto hover:underline"
             >
               <Trash2 className="w-4 h-4 mr-1" /> 履歴をリセット
             </button>
          </div>
        </div>
      </div>
    );
  }

  // Quiz Mode
  if (!CurrentProblem) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-4 font-sans text-gray-800">
      <div className="max-w-2xl mx-auto space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm">
          <div>
            <span className="text-xs font-bold text-gray-400 block mb-1">
              問題 {currentIndex + 1} / {questionQueue.length}
            </span>
            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded font-bold">
              {CurrentProblem.year}
            </span>
          </div>
          <button 
            onClick={() => setCurrentMode('menu')} 
            className="text-gray-400 hover:text-gray-600"
          >
            <XCircle className="w-6 h-6" />
          </button>
        </div>

        {/* Question Card */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-bold mb-4 border-b pb-2">{CurrentProblem.title}</h2>
          <div className="text-gray-800 mb-6 leading-relaxed whitespace-pre-wrap">
            {CurrentProblem.question}
          </div>

          <div className="space-y-3">
            {CurrentProblem.options.map((option, idx) => {
              let btnClass = "w-full text-left p-4 rounded-lg border transition duration-200 ";
              
              if (isAnswered) {
                if (idx === CurrentProblem.answerIndex) {
                  btnClass += "bg-green-100 border-green-500 text-green-900 font-bold";
                } else if (idx === selectedOption) {
                  btnClass += "bg-red-100 border-red-500 text-red-900";
                } else {
                  btnClass += "bg-gray-50 border-gray-200 text-gray-400";
                }
              } else {
                btnClass += "bg-white border-gray-200 hover:bg-blue-50 hover:border-blue-300";
              }

              return (
                <button 
                  key={idx} 
                  onClick={() => handleAnswer(idx)}
                  disabled={isAnswered}
                  className={btnClass}
                >
                  <div className="flex items-start">
                    <div className="bg-white border rounded-full w-6 h-6 flex items-center justify-center mr-3 text-xs font-bold shrink-0">
                      {['ア','イ','ウ','エ','オ'][idx]}
                    </div>
                    <span>{option}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Feedback / Next */}
        {isAnswered && (
          <div className="bg-white p-6 rounded-lg shadow-md animate-fade-in-up">
            <div className={`flex items-center mb-4 ${selectedOption === CurrentProblem.answerIndex ? 'text-green-600' : 'text-red-600'}`}>
              {selectedOption === CurrentProblem.answerIndex ? 
                <CheckCircle className="w-8 h-8 mr-2" /> : 
                <XCircle className="w-8 h-8 mr-2" />
              }
              <span className="text-xl font-bold">
                {selectedOption === CurrentProblem.answerIndex ? '正解！' : '不正解...'}
              </span>
            </div>
            
            <div className="text-gray-700 bg-gray-50 p-4 rounded border mb-4">
              <h3 className="font-bold mb-2 text-sm text-gray-500">解説</h3>
              {CurrentProblem.explanation}
            </div>

            <div className="flex items-center justify-between mt-4 pt-4 border-t">
              <label className="flex items-center cursor-pointer select-none text-gray-600 hover:text-gray-800">
                <input 
                  type="checkbox" 
                  checked={reviewList.includes(CurrentProblem.id)}
                  onChange={() => toggleReview(CurrentProblem.id)}
                  className="w-5 h-5 mr-2 rounded text-blue-600 focus:ring-blue-500"
                />
                <span className="font-medium">あとで復習する</span>
              </label>

              <button 
                onClick={nextQuestion}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-bold shadow-lg flex items-center transition"
              >
                {currentIndex < questionQueue.length - 1 ? '次の問題へ' : '結果を見る'}
                <ChevronRight className="ml-1 w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;