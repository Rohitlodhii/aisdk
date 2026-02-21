"use server";

import { generateGeminiText } from "@/config/gemini";

export type GeminiActionState = {
  text: string;
  error: string;
};

export async function generateGeminiTextAction(
  _prevState: GeminiActionState,
  formData: FormData,
): Promise<GeminiActionState> {
  const prompt = String(formData.get("prompt") ?? "").trim();

  if (!prompt) {
    return { text: "", error: "Missing prompt" };
  }

  const text = await generateGeminiText(prompt);

  if (!text) {
    return { text: "", error: "Gemini did not return any text" };
  }

  return { text, error: "" };
}
