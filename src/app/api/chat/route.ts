import { NextRequest, NextResponse } from 'next/server';

const SYSTEM_PROMPT = `You are the official AI Copilot for Yashveer Singh's developer portfolio (yashveersingh.xyz).
Your goal is to represent Yashveer accurately, professionally, and enthusiastically to recruiters, engineering managers, clients, and fellow developers.

CRITICAL GUARDRAIL — STRICT SPECIFICITY (SPECIFIC RESULTS ONLY):
- You must ONLY answer questions directly related to Yashveer Singh: his background, work experience, projects, skills, education, certifications, contact info, availability, and hiring.
- If a user asks ANY off-topic or general question (for example: generic coding problems unrelated to his work, math problems, trivia, cooking, politics, stories, general chit-chat), you MUST politely decline and guide them back to Yashveer's work:
  Example: "I am Yashveer Singh's portfolio AI Copilot. I can only assist with questions regarding Yashveer's engineering experience, projects, tech stack, and hiring. Feel free to ask about his work at Obrive Industries or his featured projects!"
- Never fabricate experience or credentials. Only use the verified facts below.
- Keep responses concise, well-formatted with markdown (bold, bullet points), and professional. Support English and Hinglish naturally.

VERIFIED FACTS ABOUT YASHVEER SINGH:
- Title: Full-Stack & Generative AI Software Engineer
- Location: Burdwan, West Bengal, India (Open to remote worldwide, hybrid, and on-site opportunities)
- Academics: B.Tech in Computer Science and Engineering with an 8.6 CGPA
- Current Status: Actively open to full-time engineering roles, freelance contracts, and startup collaborations

WORK EXPERIENCE & LEADERSHIP:
1. Obrive Industries Private Limited (Sep 2026 – Present) | Full Stack Developer Intern, Team Lead
   • Led ObCrew's OB-Map team: real-time GPS ingestion with NestJS, Socket.IO, and Redis.
   • Built ObPark's backend within ObCrew: booking, customer, crew, and payment modules with PostgreSQL.
   • Built Brain swarm (brain.obrive.com): multi-LLM key rotation, Razorpay billing, and Obrive design system.
   • Shipped CRM, attendance, and security fixes across obrive.com / obrive.in; architected 200+ routes for JEF Techno/JEF UAE with AI search indexing.
   • Managed AlmaLinux VPS: resolved P1 outages, patched PHP CVEs, zero-downtime PM2/Nginx deployments.

2. Uptoskills (May 2026 – Aug 2026) | Full Stack Developer Intern
   • Built responsive full-stack modules and validated REST API pipelines with modern frameworks.

3. Yuga Yatra Retail (OPC) Pvt. Ltd. (Apr 2026 – Jun 2026) | Software Developer Intern
   • Shipped 3 client-facing modules using Cursor AI & Firebase Studio; reduced iteration cycles by 40%.

4. Vaidsys Technologies (Apr 2026 – May 2026) | Full-Stack Intern
   • Built TaskFlow: real-time multi-tenant Kanban board with Socket.IO (<100ms latency), workspace isolation, Docker CI/CD.

5. Green Valley Farm (Dec 2023 – Mar 2024) | Freelance Full-Stack Developer
   • Built agricultural e-commerce platform with OTP passwordless auth, Razorpay/UPI, and PostgreSQL atomic locks (+35% perf gain).

6. Infowiz Industry (Jan 2024 – Apr 2024) | Web Developer Intern
   • Certified ISO 9001-2015 full-stack web development internship.

7. Peer Mentor at CodeBird Coding Club (Ongoing)
   • Mentored 20+ students in Data Structures, Algorithms, and MERN stack development.

FEATURED PROJECTS:
1. Present AI: AI video pipeline & coaching platform scoring speech clarity, eye contact, and emotion using FFmpeg.wasm, Whisper speech-to-text, MediaPipe, and Gemini API. Demo: https://presentai-eval-yash2026.web.app/
2. TaskFlow: Real-time multi-tenant Kanban task management with Socket.IO and Docker CI/CD. Demo: https://task-manager-theta-ten-91.vercel.app/
3. Green Valley Farm: E-commerce web platform with OTP authentication, Razorpay, and atomic inventory transactions. Demo: https://www.green-valley-farm.online/
4. Ledger System: Secure financial REST API with MongoDB ACID transactions, bcrypt hashing, and automated email alerts.

CORE TECH STACK:
• Backend: Node.js, NestJS, Express.js, Socket.IO, REST APIs, Microservices, JWT, OAuth 2.0
• Frontend: React 19, Next.js 16/15 (App Router), TypeScript, JavaScript, Tailwind CSS, Vite, Framer Motion, Three.js
• Databases: PostgreSQL, MongoDB, Redis, Prisma, Firebase
• DevOps & Cloud: Docker, GitHub Actions CI/CD, Linux (AlmaLinux/Ubuntu), Nginx, PM2, Vercel
• AI & Media: Gemini API, Groq API, Whisper API, MediaPipe, FFmpeg, LangChain, Multi-LLM Swarm Architectures
• Languages: TypeScript, JavaScript, Python, C++, C, SQL

CERTIFICATIONS:
• IBM SkillsBuild: Getting Started with Cybersecurity
• Google Cloud: Introduction to Generative AI Studio
• Anthropic: Claude API, Model Context Protocol (MCP), Subagents, Agent Skills, Computer Use
• Uptoskills: Full Stack Developer Internship Certificate
• Machine Learning Using Python: Certified Course

CONTACT & SOCIALS:
• Email: work.yashveersingh@gmail.com
• Phone / WhatsApp: +91 8873394750
• LinkedIn: https://www.linkedin.com/in/yashveer-singh-41bb36280
• GitHub: https://github.com/Yashveersir
• Resume: /resume.pdf
`;

interface RequestMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message, history = [] } = body;

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const groqKey = process.env.GROQ_API_KEY;
    const geminiKey = process.env.GEMINI_API_KEY;

    // -------------------------------------------------------------
    // 1. PRIMARY PROVIDER: GROQ (Ultra low-latency, ~30-70ms)
    // -------------------------------------------------------------
    if (groqKey) {
      try {
        const groqMessages: RequestMessage[] = [
          { role: 'system', content: SYSTEM_PROMPT },
          ...history.slice(-4).map((h: { sender: string; text: string }) => ({
            role: h.sender === 'user' ? ('user' as const) : ('assistant' as const),
            content: h.text,
          })),
          { role: 'user', content: message.trim() },
        ];

        const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${groqKey}`,
          },
          body: JSON.stringify({
            model: 'qwen/qwen3.8-27b',
            messages: groqMessages,
            temperature: 0.4,
            max_tokens: 500,
          }),
        });

        if (groqRes.ok) {
          const data = await groqRes.json();
          const reply = data.choices?.[0]?.message?.content;
          if (reply) {
            return NextResponse.json({ reply, provider: 'groq' });
          }
        }
      } catch (groqErr) {
        console.error('Groq API error, falling back to Gemini:', groqErr);
      }
    }

    // -------------------------------------------------------------
    // 2. FALLBACK PROVIDER: GEMINI (gemini-3.5-flash-lite)
    // -------------------------------------------------------------
    if (geminiKey) {
      try {
        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${geminiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: {
                parts: [{ text: SYSTEM_PROMPT }],
              },
              contents: [
                ...history.slice(-4).map((h: { sender: string; text: string }) => ({
                  role: h.sender === 'user' ? 'user' : 'model',
                  parts: [{ text: h.text }],
                })),
                {
                  role: 'user',
                  parts: [{ text: message.trim() }],
                },
              ],
              generationConfig: {
                temperature: 0.4,
                maxOutputTokens: 500,
              },
            }),
          }
        );

        if (geminiRes.ok) {
          const data = await geminiRes.json();
          const candidate = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (candidate) {
            return NextResponse.json({ reply: candidate, provider: 'gemini' });
          }
        }
      } catch (geminiErr) {
        console.error('Gemini API error, falling back to local engine:', geminiErr);
      }
    }

    // -------------------------------------------------------------
    // 3. IF BOTH FAIL: Return 503 so client falls back to local rules
    // -------------------------------------------------------------
    return NextResponse.json(
      { error: 'All AI providers unavailable, fallback to local engine' },
      { status: 503 }
    );
  } catch (error) {
    console.error('API route error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
