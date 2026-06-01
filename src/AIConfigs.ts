import { GoogleGenAI } from "@google/genai";
import * as vscode from 'vscode';

const ai = new GoogleGenAI({
  apiKey: 'api-key-goes-here', // Replace with your actual API key
});
const surroundingCode = () => {
    const editor = vscode.window.activeTextEditor;

    if (!editor) {
        return;
    }

    return editor.document.getText();
}

const buildPrompt = () => {
    return `
You are a coding mentor.

The developer:
- Has been idle for 45 seconds
- Edited the same function 17 times
- Cursor keeps moving between lines 45-60

Current code:

${surroundingCode()}

Infer:
1. What they are trying to build.
2. Where they are likely stuck.
3. One next step to try.

Respond in under 100 words.
`;
}

export async function getAIInsight() {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: buildPrompt(),
        });
        return response.text;
    } catch (error) {
        console.error("Error fetching AI insight:", error);
        return "Sorry, I couldn't fetch insights at the moment.";
    }
}

