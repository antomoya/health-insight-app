import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

export async function POST(request: NextRequest) {
  try {
    // APIキーの確認
    if (!process.env.GEMINI_API_KEY) {
      console.error('GEMINI_API_KEYが設定されていません');
      return NextResponse.json(
        { error: 'GEMINI_API_KEYが設定されていません' },
        { status: 500 }
      );
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    const formData = await request.formData();
    const imageFile = formData.get('image') as File;

    if (!imageFile) {
      return NextResponse.json(
        { error: '画像ファイルが提供されていません' },
        { status: 400 }
      );
    }

    // 画像をBase64に変換
    const arrayBuffer = await imageFile.arrayBuffer();
    const base64Image = Buffer.from(arrayBuffer).toString('base64');
    const mimeType = imageFile.type;

    console.log('画像を処理中...', { size: imageFile.size, type: mimeType });

    // Gemini 1.5 Pro Visionモデルを使用（画像入力対応）
    // エラーメッセージから、v1beta APIが使われているため、モデル名が異なる可能性がある
    // Google AI Studioで利用可能なモデル名を確認してください
    // 一般的に、画像入力に対応したモデル名を試します
    const modelNames = [
      'gemini-1.5-flash',         // Flashモデル（画像対応、推奨）
      'gemini-1.5-pro',           // Proモデル（画像対応）
      'gemini-pro',               // 標準Proモデル
    ];
    
    // まず最初のモデルで試す
    let model = genAI.getGenerativeModel({ model: modelNames[0] });
    console.log(`モデル ${modelNames[0]} を使用します`);

    // OCR: 画像から検査項目と数値を抽出
    const ocrPrompt = `この血液検査結果の画像から、すべての検査項目名と数値を正確に抽出してください。
以下の形式でJSONとして出力してください：
{
  "items": [
    {
      "name": "検査項目名",
      "value": "数値",
      "unit": "単位",
      "reference": "基準値範囲（もしあれば）"
    }
  ]
}

例：
{
  "items": [
    {
      "name": "ヘモグロビン",
      "value": "12.5",
      "unit": "g/dL",
      "reference": "13.5-17.0"
    },
    {
      "name": "AST",
      "value": "45",
      "unit": "U/L",
      "reference": "13-30"
    }
  ]
}

画像内のすべての検査項目を漏れなく抽出してください。JSONのみを出力してください。`;

    console.log('OCRを実行中...');
    let ocrResult;
    let ocrError;
    
    // 最初のモデルで試す
    try {
      ocrResult = await model.generateContent([
        {
          text: ocrPrompt,
        },
        {
          inlineData: {
            data: base64Image,
            mimeType: mimeType,
          },
        },
      ]);
    } catch (error: any) {
      ocrError = error;
      console.error('最初のモデルでエラー:', error.message);
      
      // エラーがモデル名関連の場合、他のモデルを試す
      if (error.message && error.message.includes('not found')) {
        console.log('他のモデルを試します...');
        for (let i = 1; i < modelNames.length; i++) {
          try {
            model = genAI.getGenerativeModel({ model: modelNames[i] });
            console.log(`モデル ${modelNames[i]} を試します`);
            ocrResult = await model.generateContent([
              {
                text: ocrPrompt,
              },
              {
                inlineData: {
                  data: base64Image,
                  mimeType: mimeType,
                },
              },
            ]);
            console.log(`モデル ${modelNames[i]} で成功しました`);
            break;
          } catch (retryError: any) {
            console.error(`モデル ${modelNames[i]} でもエラー:`, retryError.message);
            if (i === modelNames.length - 1) {
              throw new Error(
                `すべてのモデルでエラーが発生しました。\n` +
                `試したモデル: ${modelNames.join(', ')}\n` +
                `最後のエラー: ${retryError.message}\n\n` +
                `Google AI Studio (https://aistudio.google.com/) で、` +
                `あなたのAPIキーで利用可能なモデル名を確認してください。\n` +
                `一般的に、画像入力に対応したモデル名は "gemini-1.5-flash" または "gemini-1.5-pro" です。`
              );
            }
          }
        }
      } else {
        throw error;
      }
    }
    
    if (!ocrResult) {
      throw ocrError || new Error('OCRの実行に失敗しました');
    }

    const ocrText = ocrResult.response.text();
    console.log('OCR結果:', ocrText.substring(0, 200));
    
    // OCR結果をパース
    let bloodTestData;
    try {
      // JSON部分を抽出（コードブロックがある場合を考慮）
      const jsonMatch = ocrText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        bloodTestData = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('JSONが見つかりません');
      }
    } catch (parseError) {
      return NextResponse.json(
        { error: 'OCR結果の解析に失敗しました', details: ocrText },
        { status: 500 }
      );
    }

    // 健康仮説を生成
    const hypothesisPrompt = `あなたは分子栄養学と臨床医学の知識を持つ専門家です。
血液検査の結果から、ビジネスパーソンの仕事のパフォーマンスやストレスへの影響を分析し、
科学的根拠に基づいた仮説を提示してください。

以下の観点から分析してください：
1. 各数値が基準値から外れている場合、それが仕事のパフォーマンスにどう影響するか
2. 分子栄養学的な視点から、栄養素の不足や代謝の問題が疑われる場合の説明
3. ストレスや疲労との関連性
4. 具体的で実践的な改善提案

以下の血液検査結果を分析してください：
${JSON.stringify(bloodTestData, null, 2)}

回答は以下のJSON形式で出力してください：
{
  "summary": "全体の要約（2-3文）",
  "hypotheses": [
    {
      "item": "検査項目名",
      "status": "正常/要注意/異常",
      "impact": "仕事への影響の説明",
      "reason": "医学的・栄養学的な理由",
      "suggestion": "改善提案"
    }
  ],
  "overallRecommendation": "総合的な推奨事項"
}

JSONのみを出力してください。`;

    console.log('健康仮説を生成中...');
    const hypothesisResult = await model.generateContent(hypothesisPrompt);
    const hypothesisText = hypothesisResult.response.text();
    console.log('仮説生成完了');
    
    // 仮説結果をパース
    let hypothesisData;
    try {
      const jsonMatch = hypothesisText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        hypothesisData = JSON.parse(jsonMatch[0]);
      } else {
        // JSON形式でない場合、テキストとして扱う
        hypothesisData = {
          summary: hypothesisText,
          hypotheses: [],
          overallRecommendation: hypothesisText,
        };
      }
    } catch (parseError) {
      hypothesisData = {
        summary: hypothesisText,
        hypotheses: [],
        overallRecommendation: hypothesisText,
      };
    }

    return NextResponse.json({
      success: true,
      bloodTestData,
      hypothesis: hypothesisData,
    });
  } catch (error: any) {
    console.error('解析エラー:', error);
    console.error('エラー詳細:', {
      message: error.message,
      stack: error.stack,
      name: error.name,
    });
    
    // より詳細なエラーメッセージを返す
    let errorMessage = '解析中にエラーが発生しました';
    if (error.message) {
      errorMessage += `: ${error.message}`;
    }
    
    // モデル名関連のエラーの場合、より詳細な情報を提供
    if (error.message && error.message.includes('not found')) {
      errorMessage += '\n\n【利用可能なモデル名の確認方法】\n';
      errorMessage += '1. Google AI Studio (https://aistudio.google.com/) にアクセス\n';
      errorMessage += '2. 左側のメニューから「Get code」をクリック\n';
      errorMessage += '3. コード例に表示されるモデル名を確認\n';
      errorMessage += 'または、Playgroundでモデル選択のドロップダウンを確認してください。\n';
      errorMessage += '\n一般的なモデル名: gemini-1.5-flash, gemini-1.5-pro, gemini-pro';
    }
    
    return NextResponse.json(
      {
        error: errorMessage,
        details: error.message || 'Unknown error',
        stack: process.env.NODE_ENV === 'development' ? error.stack : undefined,
      },
      { status: 500 }
    );
  }
}
