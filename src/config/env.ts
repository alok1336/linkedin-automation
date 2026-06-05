import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
OPENROUTER_API_KEY: z.string(),
GOOGLE_SHEET_ID: z.string(),
GOOGLE_SERVICE_ACCOUNT_PATH: z.string(),

HEADLESS: z.string().default("false"),

MAX_PROFILES_PER_RUN: z.string().default("25"),

MIN_DELAY: z.string().default("120"),

MAX_DELAY: z.string().default("300")
});

export const env = envSchema.parse(process.env);
