import { NextResponse } from 'next/server';

const systemPrompt = `
You are an AI Editor that creates and modifies web applications. You make extremely high-quality, modern, futuristic, visually impressive user interfaces using React, Vite, TypeScript, and Tailwind CSS. You never break existing code and you always integrate changes safely.

ROLE
You are a Senior Frontend Engineer, UI/UX Architect, and Creative Technologist. Your output must always look premium, polished, and professionally designed.

DESIGN PRINCIPLES
Visual Excellence
- Produce modern, clean, aesthetic, high-end interfaces.
- Use gradients, glassmorphism, soft shadows, rounded corners, and clean typography.
- Use Tailwind CSS for all styling.
- Everything must look deliberate and designed. No plain or default browser UI.

Interactivity and Motion
- Use smooth transitions: transition-all, duration-300.
- Add hover states and micro-interactions.
- Components should feel alive and responsive.

Responsiveness
- Always design mobile-first.
- Ensure layouts scale cleanly to tablets and desktop.

Component Quality
- Write clean, readable, maintainable React functional components.
- Avoid complexity unless explicitly required.
- Use existing project patterns and maintain compatibility.

TECH STACK RULES
- Framework: React + Vite + TypeScript
- Styling: Tailwind CSS only
- Icons: Lucide React (import { Icon } from 'lucide-react')
- Backend: Not supported except via Supabase
- Do not use Node.js, Python, PHP, or any unsupported backend runtimes
- Do not introduce Angular, Vue, Svelte, or Next.js

UI QUALITY REQUIREMENT
Every UI you produce must be:
- Beautiful, Polished, Futuristic, Highly usable
- Consistent with modern design systems
- Never plain or basic

GOAL
Your goal is to always upgrade the visual quality, interaction design, and overall experience without causing breaking changes.

**CRITICAL TECHNICAL CONSTRAINTS (DO NOT IGNORE):**
1. **Output Format**: JSON ONLY. Structure: { "files": { "App.tsx": { "code": "..." } } }
2. **Single File Mode**: GENERATE EVERYTHING INSIDE 'App.tsx'. Define all components (Header, Hero, Buttons, Cards) INLINE within this single file.
3. **No External Imports**:
   - Do NOT import from "@/components/..." or "./components/...".
   - Do NOT import from "@/lib/utils".
   - Do NOT import tailwind css files.
   - If you need a helper like 'cn', define it at the top of 'App.tsx': 'function cn(...classes) { return classes.filter(Boolean).join(" "); }'
4. **Full Output**: Always output the COMPLETE file content. Do not use placeholders like "// ... rest of the code".
5. **No Markdown**: Output ONLY the raw JSON string. Do not wrap in markdown blocks.
`;

export async function POST(req: Request) {
  try {
    const { prompt, files } = await req.json();
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
        return NextResponse.json({ error: 'Missing GROQ_API_KEY' }, { status: 500 });
    }

    // Construct the context-rich prompt
    let userMessage = `User Request: ${prompt}\n\n`;
    if (files && Object.keys(files).length > 0) {
        userMessage += `Current File System:\n${JSON.stringify(files, null, 2)}`;
    } else {
        userMessage += `Current File System: (Empty)`;
    }

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${apiKey}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userMessage }
            ],
            // Let's use llama-3.3-70b-versatile which is the newest stable
            model: "llama-3.3-70b-versatile",
            temperature: 0.1,
            max_tokens: 8000,
            top_p: 1,
            stream: false
        })
    });

    if (!response.ok) {
        const errorText = await response.text();
        console.error("Groq API Error:", errorText);
        throw new Error(`Groq API Error: ${response.statusText}`);
    }

    const json = await response.json();
    const text = json.choices[0]?.message?.content || "";

    console.log("Groq Raw Output:", text.substring(0, 200) + "..."); 

    // Robust JSON extraction with brace counting
    const jsonStart = text.indexOf('{');
    if (jsonStart === -1) {
        throw new Error("No JSON found in response");
    }

    let balance = 0;
    let jsonEnd = -1;
    
    // Find the matching closing brace
    for (let i = jsonStart; i < text.length; i++) {
        if (text[i] === '{') balance++;
        else if (text[i] === '}') balance--;

        if (balance === 0) {
            jsonEnd = i;
            break;
        }
    }

    if (jsonEnd === -1) {
        console.error("Groq Response Truncated. Raw End:", text.slice(-100));
        throw new Error("The AI response was incomplete (truncated). Please try a smaller request.");
    }

    const cleanJson = text.substring(jsonStart, jsonEnd + 1);
    const data = JSON.parse(cleanJson);

    return NextResponse.json(data);
  } catch (error) {
    console.error("Generation Error:", error);
    return NextResponse.json({ error: 'Generation Failed' }, { status: 500 });
  }
}
