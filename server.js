import "dotenv/config"; // loads .env automatically
import express from "express";
import bodyParser from "body-parser";
import { BedrockRuntimeClient, ConverseCommand } from "@aws-sdk/client-bedrock-runtime";

const app = express();
app.use(bodyParser.json({ limit: "10mb" }));

// Use env vars
const region = process.env.AWS_REGION || "us-east-1";
const port = process.env.PORT || 3000;
const host = process.env.HOST || "0.0.0.0";

const client = new BedrockRuntimeClient({ region });

app.post("/analyze", async (req, res) => {
  try {
    const { imageBase64, format } = req.body;
    if (!imageBase64) {
      return res.status(400).json({ error: "No image provided" });
    }

    const imageFormat = format === "png" ? "png" : "jpeg";

   const command = new ConverseCommand({
  modelId: "amazon.nova-pro-v1:0",
  messages: [
    {
      role: "user",
      content: [
        {
          text: `
Classify this waste item and return JSON in this exact format:

{
  "items": [
    {
      "label": "<item name>",
      "bin": "<yellow|blue|green|brown|e-waste|general>",
      "confidence": <0.0-1.0>,
      "contamination": "<clean|dirty>",
      "recyclable": <true|false>
    }
  ],
  "explanation": "<short explanation>",
  "fact": "<related fact>",
  "points": <calculated points>,
  "co2": <estimated value>,
  "totals": {},
}

Rules for points:
- Plastic/Metal (yellow) = 2 points each
- Paper (blue) = 1 point each
- Glass (green) = 3 points each
- Organic (brown) = 5 points each
- E-waste = 10 points each
- General = 10 points each
`
        },
        {
          image: {
            format: imageFormat,
            source: { bytes: Buffer.from(imageBase64, "base64") }
          }
        }
      ],
    },
  ],
});


    const response = await client.send(command);
    const textOutput = response.output?.message?.content?.[0]?.text || "{}";

    let result;
    try {
      result = JSON.parse(textOutput);
    } catch {
      result = { explanation: textOutput };
    }

    res.json(result);
  } catch (err) {
    console.error("Analyze error:", err);
    res.status(500).json({ error: "Internal server error", details: err.message });
  }
});

// Use env PORT + HOST
app.listen(port, host, () => {
  cconsole.log(`Backend listening at http://${host}:${port}`);
});
