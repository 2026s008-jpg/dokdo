import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for body parsing
  app.use(express.json());

  // API endpoint for reflection / feedback generation
  app.post("/api/generate-reflection", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.includes("placeholder") || apiKey.includes("YOUR")) {
        return res.status(401).json({ 
          error: "GEMINI_API_KEY가 입력되지 않았거나 유효하지 않습니다.\nAI Studio 우측 상단의 [Settings] -> [Secrets] 메뉴(또는 .env)에서 GEMINI_API_KEY를 추가하고 서버를 재부팅해 주세요." 
        });
      }

      const { keywords, courseTitle } = req.body;
      if (!keywords || typeof keywords !== "string") {
        return res.status(400).json({ error: "소감문 생성에 필요한 키워드를 입력해 주세요." });
      }

      // Initialize Gemini client on the server lazily
      // User-Agent: aistudio-build is mandatory for telemetry tracking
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
      res.json({ text });
    } catch (error: any) {
      console.error("Gemini Generation Error:", error);
      res.status(500).json({ error: `AI 소감문을 작성하는 중 오류가 발생했습니다: ${error.message || error}` });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
