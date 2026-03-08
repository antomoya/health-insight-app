'use client';

import { useState } from 'react';
import ImageUpload from '@/components/ImageUpload';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20">
      <main className="container mx-auto px-4 py-12 sm:py-16 lg:py-20">
        <div className="max-w-3xl mx-auto">
          {/* ヘッダーセクション */}
          <div className="text-center mb-12 sm:mb-16">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-slate-800 mb-4 leading-tight">
              あなたの健康と
              <br className="sm:hidden" />
              <span className="font-normal">働きやすさ</span>を
              <br className="sm:hidden" />
              見つめ直す
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 mt-6 max-w-2xl mx-auto leading-relaxed">
              血液検査の結果から、仕事のパフォーマンスやストレスへの影響を
              <br className="hidden sm:block" />
              科学的な視点で読み解きます
            </p>
          </div>

          {/* アップロードセクション */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg shadow-slate-200/50 p-6 sm:p-8 lg:p-10 border border-slate-100">
            <ImageUpload />
          </div>

          {/* 説明セクション */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-2 text-slate-500 text-sm">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>血液検査の画像（JPG、PNG）をアップロードしてください</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
