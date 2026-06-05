import axios from "axios";
import { env } from "../config/env.js";
import { Profile } from "../types/profile.js";

export class OpenRouterService {
private readonly model = "openai/gpt-4o-mini";

async generateNote(
profile: Profile
): Promise<string> {


const prompt = `


Generate a professional LinkedIn connection request.

Name: ${profile.name}

Headline: ${profile.headline}

Location: ${profile.location}

Rules:

* Maximum 200 characters
* Professional
* Personalized
* No emojis
* No sales pitch
  `;

  const response = await axios.post(
  "https://openrouter.ai/api/v1/chat/completions",
  {
  model: this.model,
  messages: [
  {
  role: "user",
  content: prompt
  }
  ]
  },
  {
  headers: {
  Authorization: `Bearer ${env.OPENROUTER_API_KEY}`,
  "Content-Type": "application/json"
  }
  }
  );

  return response.data.choices[0].message.content.trim();
  }
  }
