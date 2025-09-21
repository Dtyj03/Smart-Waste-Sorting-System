// src/api.ts

// Read API URL from .env (Expo only exposes EXPO_PUBLIC_* vars)
const API_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:3000"; // Replace with your computer IP

// ---------- Types ----------
export type BinType = "yellow" | "blue" | "green" | "brown" | "e-waste" | "general";

export interface WasteItem {
  label: string;
  bin: BinType;
  confidence: number;
  contamination: "clean" | "dirty";
  recyclable: boolean;
}

export interface AnalyzeResult {
  items: WasteItem[];
  explanation: string;
  fact: string;
  points: number;
  co2: number;
  totals: Record<string, number>;
  error?: string;
  details?: string;
}

// ---------- API call ----------
export async function analyzeImage(imageBase64: string): Promise<AnalyzeResult> {
  try {
    const res = await fetch(`${API_URL}/analyze`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ imageBase64, format: "jpeg" }), // Expo Camera saves JPEG by default
    });

    if (!res.ok) {
      throw new Error(`Backend error: ${res.status}`);
    }

    const data = await res.json();

    // Ensure shape always matches AnalyzeResult
    return {
      items: Array.isArray(data.items) ? data.items : [],
      explanation: data.explanation || "No explanation.",
      fact: data.fact || "",
      points: typeof data.points === "number" ? data.points : 0,
      co2: typeof data.co2 === "number" ? data.co2 : 0,
      totals: data.totals || {},
      error: data.error,
      details: data.details,
    };
  } catch (err: any) {
    console.error("Error calling backend:", err);
    return {
      items: [],
      explanation: "",
      fact: "",
      points: 0,
      co2: 0,
      totals: {},
      error: "Failed to analyze image",
      details: err.message,
    };
  }
}
