import type { VercelRequest, VercelResponse } from "@vercel/node";
import { GoogleGenAI } from "@google/genai";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // CORS support
  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS,PATCH,DELETE,POST,PUT");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version"
  );

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed. Use POST." });
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.includes("placeholder") || apiKey.includes("YOUR")) {
      return res.status(401).json({ 
        error: "GEMINI_API_KEY가 설정되지 않았거나 올바르지 않습니다.\n\nVercel 프로젝트의 [Settings] -> [Environment Variables] 메뉴에서 GEMINI_API_KEY를 추가 완료하셨는지 확인해 주세요." 
      });
    }

    const { keywords, courseTitle } = req.body;
    if (!keywords || typeof keywords !== "string") {
      return res.status(400).json({ error: "소감문 생성에 필요한 키워드를 입력해 주세요." });
    }

    const ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    const prompt = `독도 주권 교육 (${courseTitle || '학습 단원'})에 대한 중고등학생용 소감문(감상문)을 자동으로 작성해줘.
사용자가 입력한 핵심 키워드: "${keywords}"

작성 규칙:
1. 독도가 가진 지리적 가치와 역사적 사료(예: 세종실록지리지, 태정관 지령)를 바탕으로, 한일 양국 청소년의 상호 이해와 평화로운 미래 공동체적 해결 방안을 추구하는 내용을 수록할 것.
2. 일방적인 감정적 분풀이나 자극적 단어는 배제하고, 사실에 기반하여 차분하고 지적인 교훈을 전달할 것.
3. 분량은 가독성이 훌륭한 3~4문장의 깔끔한 한 개의 단락으로 간결하게 구성할 것.
4. 한국어로 쓰되, 정중하고 감성적인 중고등학생 다운 진솔한 어조(~배웠습니다, ~다짐했습니다, ~생각합니다)로 작성할 것.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    const text = response.text || "생성된 내용이 없습니다. 키워드를 더 자세히 적어보세요.";
    return res.status(200).json({ text });
  } catch (error: any) {
    console.error("Gemini Generation Error on Vercel:", error);
    return res.status(500).json({ error: `AI 소감문을 작성하는 중 오류가 발생했습니다: ${error.message || error}` });
  }
}
