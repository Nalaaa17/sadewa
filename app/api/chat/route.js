import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
import fs from 'fs';
import path from 'path';

export async function POST(req) {
  try {
    const { message } = await req.json();

    // 1. CEK API KEY
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error("EROR: GEMINI_API_KEY tidak ditemukan di .env.local");
      return NextResponse.json({ error: "API Key belum dipasang" }, { status: 500 });
    }

    // 2. CEK FILE DATA DESA
    const filePath = path.join(process.cwd(), 'data-desa.txt');
    if (!fs.existsSync(filePath)) {
      console.error("EROR: File data-desa.txt tidak ditemukan di root folder");
      return NextResponse.json({ error: "File data-desa.txt hilang" }, { status: 500 });
    }
    const informasiDesa = fs.readFileSync(filePath, 'utf8');

    // 3. PANGGIL GEMINI
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash", 
      systemInstruction: `Kamu adalah SiDesa. Gunakan data ini: \n${informasiDesa}`
    });

    const result = await model.generateContent(message);
    const response = await result.response.text();

    return NextResponse.json({ reply: response });

  } catch (error) {
    // INI AKAN MUNCUL DI TERMINAL VS CODE KAMU
    console.error("EROR SISTEM CHAT:", error.message);
    return NextResponse.json({ error: "Eror: " + error.message }, { status: 500 });
  }
}