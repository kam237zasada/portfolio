import OpenAI from "openai";
import fs from "fs";
import path from "path";
import { randomUUID } from "crypto";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const AUDIO_DIR = path.join(__dirname, "../../audio");

function ensureAudioDir(): void {
  if (!fs.existsSync(AUDIO_DIR)) {
    fs.mkdirSync(AUDIO_DIR, { recursive: true });
  }
}

export async function transcribeAudio(audioFilePath: string): Promise<string> {
  const fileStream = fs.createReadStream(audioFilePath);

  const transcription = await openai.audio.transcriptions.create({
    file: fileStream,
    model: "whisper-1",
  });

  return transcription.text;
}

export async function generateSpeech(text: string): Promise<string> {
  ensureAudioDir();

  const fileName = `speech-${randomUUID()}.mp3`;
  const filePath = path.join(AUDIO_DIR, fileName);

  const response = await openai.audio.speech.create({
    model: "tts-1",
    voice: "alloy",
    input: text,
  });

  const buffer = Buffer.from(await response.arrayBuffer());
  fs.writeFileSync(filePath, buffer);

  return fileName;
}
