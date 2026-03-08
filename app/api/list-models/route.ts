import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

export async function GET() {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'GEMINI_API_KEYが設定されていません' },
        { status: 500 }
      );
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    
    // 利用可能なモデルをリストアップ
    const models = await genAI.listModels();
    
    const modelList = models.map((model: any) => ({
      name: model.name,
      displayName: model.displayName,
      supportedGenerationMethods: model.supportedGenerationMethods,
    }));

    return NextResponse.json({
      success: true,
      models: modelList,
    });
  } catch (error: any) {
    console.error('モデルリスト取得エラー:', error);
    return NextResponse.json(
      {
        error: 'モデルリストの取得に失敗しました',
        details: error.message || 'Unknown error',
      },
      { status: 500 }
    );
  }
}

