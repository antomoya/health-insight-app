'use client';

interface HypothesisItem {
  item: string;
  status: string;
  impact: string;
  reason: string;
  suggestion: string;
}

interface AnalysisResultProps {
  bloodTestData: {
    items: Array<{
      name: string;
      value: string;
      unit?: string;
      reference?: string;
    }>;
  };
  hypothesis: {
    summary: string;
    hypotheses: HypothesisItem[];
    overallRecommendation: string;
  };
  onReset: () => void;
}

export default function AnalysisResult({
  bloodTestData,
  hypothesis,
  onReset,
}: AnalysisResultProps) {
  const getStatusColor = (status: string) => {
    if (status.includes('正常')) {
      return 'bg-green-100 text-green-800 border-green-200';
    } else if (status.includes('要注意') || status.includes('軽度')) {
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    } else {
      return 'bg-red-100 text-red-800 border-red-200';
    }
  };

  return (
    <div className="space-y-8">
      {/* サマリーセクション */}
      <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-6 border border-indigo-100">
        <h2 className="text-xl font-semibold text-slate-800 mb-3 flex items-center gap-2">
          <svg
            className="w-6 h-6 text-indigo-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          分析結果サマリー
        </h2>
        <p className="text-slate-700 leading-relaxed">{hypothesis.summary}</p>
      </div>

      {/* 検査データ一覧 */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">
          抽出された検査データ
        </h3>
        <div className="space-y-3">
          {bloodTestData.items.map((item, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 bg-slate-50 rounded-lg"
            >
              <div className="flex-1">
                <span className="font-medium text-slate-800">{item.name}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span className="text-slate-700">
                  {item.value} {item.unit || ''}
                </span>
                {item.reference && (
                  <span className="text-slate-500 text-xs">
                    (基準値: {item.reference})
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 仮説セクション */}
      {hypothesis.hypotheses && hypothesis.hypotheses.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-800">
            詳細な健康仮説
          </h3>
          {hypothesis.hypotheses.map((hyp, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <h4 className="text-lg font-medium text-slate-800">
                  {hyp.item}
                </h4>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                    hyp.status
                  )}`}
                >
                  {hyp.status}
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <h5 className="text-sm font-semibold text-slate-600 mb-1 flex items-center gap-2">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    仕事への影響
                  </h5>
                  <p className="text-slate-700 leading-relaxed">{hyp.impact}</p>
                </div>

                <div>
                  <h5 className="text-sm font-semibold text-slate-600 mb-1 flex items-center gap-2">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    科学的根拠
                  </h5>
                  <p className="text-slate-700 leading-relaxed">{hyp.reason}</p>
                </div>

                <div className="bg-indigo-50 rounded-lg p-4 border border-indigo-100">
                  <h5 className="text-sm font-semibold text-indigo-800 mb-1 flex items-center gap-2">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                      />
                    </svg>
                    改善提案
                  </h5>
                  <p className="text-indigo-900 leading-relaxed">
                    {hyp.suggestion}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 総合推奨事項 */}
      <div className="bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl p-6 border border-slate-200">
        <h3 className="text-lg font-semibold text-slate-800 mb-3 flex items-center gap-2">
          <svg
            className="w-6 h-6 text-slate-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
            />
          </svg>
          総合的な推奨事項
        </h3>
        <p className="text-slate-700 leading-relaxed">
          {hypothesis.overallRecommendation}
        </p>
      </div>

      {/* 注意書き */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
        <p className="text-sm text-amber-800 flex items-start gap-2">
          <svg
            className="w-5 h-5 flex-shrink-0 mt-0.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          <span>
            <strong>免責事項：</strong>
            このアプリは医療診断を提供するものではありません。表示される内容は一般的な医学知識と分子栄養学の知見に基づいた仮説であり、実際の診断や治療の代わりにはなりません。健康に関する懸念がある場合は、必ず医療専門家にご相談ください。
          </span>
        </p>
      </div>

      {/* リセットボタン */}
      <button
        onClick={onReset}
        className="w-full px-6 py-3 rounded-lg font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors duration-200 border border-slate-200"
      >
        新しい画像を解析する
      </button>
    </div>
  );
}

