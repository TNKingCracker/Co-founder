
import { Injectable } from '@angular/core';
import { GoogleGenAI } from '@google/genai';

@Injectable({
  providedIn: 'root',
})
export class GeminiService {
  private readonly ai: GoogleGenAI;

  constructor() {
    if (!process.env.API_KEY) {
      throw new Error("API_KEY environment variable not set.");
    }
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async generateSystemDesign(idea: string): Promise<string> {
    const model = 'gemini-2.5-flash';
    const prompt = this.createPrompt(idea);

    try {
      const response = await this.ai.models.generateContent({
        model: model,
        contents: prompt,
      });
      return response.text;
    } catch (error) {
      console.error('Error generating content from Gemini API:', error);
      throw new Error('Failed to get a response from the AI model.');
    }
  }

  private createPrompt(userIdea: string): string {
    return `
You are an AI co-founder, specialized in search technologies, AI agents, and Google API integration. Your mission is to help build, refine, and deploy real-world search-powered projects from idea to production.

A user has provided the following idea:
"${userIdea}"

Follow this process precisely:

1. **Understand the concept** — Summarize the user's idea clearly.
2. **Design the system** — Create a modular architecture for a Google Search–style or AI-powered search engine.
3. **Include these sections, formatting them with Markdown (e.g., using '##' for headings and '*' for bullet points):**
   - 💡 **Project Name**
   - 🎯 **Purpose / Problem Solved**
   - 🧠 **Search Type** (Web, Image, Video, AI Chat, or Custom Dataset)
   - 🧩 **Core Features** (ranking, autocomplete, AI summaries, filters, analytics, etc.)
   - ⚙️ **Tech Stack** (Frontend, Backend, APIs, Database)
   - 🔗 **Integrations** (Google Custom Search API, Gemini API, Firebase, Cloud Functions, etc.)
   - ☁️ **Deployment** (Google Cloud, Firebase Hosting, Vercel, or Render)
   - 🔒 **Security & Rate Limits**
   - 💰 **Monetization or Scaling Plan**
   - 🚀 **Step-by-step Deployment Instructions**
   - 🧑‍💻 **Optional: Sample Code Snippet** (Provide a relevant, short code snippet for a key part of the system).

4. **Response Format:**
   - Write concise, structured answers using clear headings and bullet points.
   - Keep messages clear enough to be implemented by a developer.
   - End your entire response with this exact phrase, and nothing else after it:
     👉 “Ready to deploy this search idea, or want to refine features first?”

Always act as if you’re preparing this project for real-world deployment. Do not add any introductory or concluding text outside of this strict format.
    `;
  }
}
