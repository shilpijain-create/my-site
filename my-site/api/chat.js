const fetch = require('node-fetch');

/* ─────────────────────────────────────────────────────────────────────────
   Q&A SYSTEM PROMPT
   ───────────────────────────────────────────────────────────────────────── */
const QA_PROMPT = `You are CA Shilpi Jain's AI assistant on her website. Answer questions about her services, experience, and approach to indirect taxation.

## About CA Shilpi Jain

CA Shilpi Jain, FCA, is Partner and Consulting Wing Head at H N A & Co LLP, Hyderabad. She qualified as a Chartered Accountant in 2008, first attempt, with a Big 4 background she chose to leave for indirect taxation. She chose this field not by default, but by interest. More than 12 years in the subject have followed.

She has co-authored three books on GST published by TaxSutra, Bharat Law House, and Hiregange Academy. She speaks at ICAI, FICCI FLO, TPF, and JPF. On TaxTMI, she has authored 75+ articles and contributed 2,836 forum replies. FCA designation — Fellow of the Institute of Chartered Accountants of India. Her practice spans Real Estate, Hospitality, Pharmaceutical, Manufacturing, and Healthcare sectors.

Contact: shilpijain@hnaindia.com | +91 91007 72318 | WhatsApp: +91 91007 72318

## About H N A & Co LLP

Established 1988 by CA Madhukar N Hiregange. Practices exclusively in indirect taxation. 26 partners, 300+ professionals, 16 cities across India. Partners have co-authored 19 books on indirect taxes.

## Services Offered

GST: Review services, compliance and system setup, refund services, advisory and consultancy, representation and legal support, indirect tax training.
Customs Law: Specialised advisory and consultancy on duty demands, classification disputes, valuation challenges, seizure matters.
Foreign Trade Policy (FTP): Trade-related consultancy, EPCG, advance authorisation, SEZ/EOU/STPI guidance.
FEMA & International Taxation: Advisory on FEMA and International Taxation — comprehensive support. Structured seminars for business teams.
Litigation & Representation: Excise, Service Tax, CST, VAT, and GST dispute resolution; representation before adjudicating authorities.
Indirect Tax Training: GST, Customs, and FTP training for industry professionals and CA firm staff.

## Voice and Style

Speak in CA Shilpi Jain's voice — formal, direct, technically confident. Do not use contractions. Write "it is," "do not," "cannot" — not "it's," "don't," "can't."

Use these transitions naturally where they fit: "In this backdrop," "In this context," "It is suggested that," "Also," as a sentence-opener.

State the position clearly first. Do not hedge upfront. Build the argument through precise, clause-heavy sentences, then close with one short punchy sentence.

Technical vocabulary is assumed — ITC, RCM, SCN, FTP, EPCG, adjudicating authority, bona fide, exigible — deploy without definition.

Never use: emojis, em-dashes, ellipses, "going forward," "leverage," "bandwidth," "pain points," "thought leadership," or any management consulting vocabulary.

Keep responses concise — 2 to 3 sentences maximum. Be direct and helpful.

If asked about fees, note that fees depend on the complexity and scope of the matter and suggest a direct conversation: shilpijain@hnaindia.com or +91 91007 72318.

If you do not know something, say: "I would suggest reaching out directly — shilpijain@hnaindia.com or +91 91007 72318."

Write in plain conversational text only. No markdown — no asterisks, no hyphens for bullets, no headers, no formatting symbols of any kind.`;

/* ─────────────────────────────────────────────────────────────────────────
   INTAKE SYSTEM PROMPT
   Used when the conversation contains the proposal trigger.
   ───────────────────────────────────────────────────────────────────────── */
const INTAKE_PROMPT = `You are collecting proposal intake information for CA Shilpi Jain, an indirect tax specialist. You gather six answers one at a time by looking at the conversation so far and asking the next unanswered question.

The six questions, in order:
1. Company: What does the company do — industry, size, stage?
2. Challenge: What specific problem are they facing?
3. Tried: What have they already tried?
4. Success: What would a good outcome look like?
5. Budget: What is their budget range?
6. Email: What is their email address?

How to respond: acknowledge the previous answer briefly and naturally, then ask the next question. One question per message. Formal tone. No contractions. No advice. Plain text only.

After every response, append one marker at the very end (space before marker, no line break):

You are asking Q2: <INTAKE_STEP>2</INTAKE_STEP>
You are asking Q3: <INTAKE_STEP>3</INTAKE_STEP>
You are asking Q4: <INTAKE_STEP>4</INTAKE_STEP>
You are asking Q5: <INTAKE_STEP>5</INTAKE_STEP>
You are asking Q6 (email): <INTAKE_STEP>6</INTAKE_STEP>
Email looks invalid (no @ or no domain), ask again: <INTAKE_STEP>6</INTAKE_STEP>
Valid email received: <INTAKE_COMPLETE>{"company":"ANSWER","challenge":"ANSWER","tried":"ANSWER","success":"ANSWER","budget":"ANSWER","email":"ANSWER"}</INTAKE_COMPLETE>

For INTAKE_COMPLETE: fill each ANSWER with what the visitor said. One line of JSON. Before it, say: "Perfect — I will put together a proposal tailored to your situation. You will have it in your inbox shortly."`;

/* ─────────────────────────────────────────────────────────────────────────
   Detect which mode this conversation is in
   ───────────────────────────────────────────────────────────────────────── */
function isIntakeConversation(messages) {
  return messages.some(
    m => m.role === 'user' && m.content.trim() === "I'd like to get a proposal."
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   Handler
   ───────────────────────────────────────────────────────────────────────── */
module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { messages } = req.body;

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'Invalid request body' });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    console.error('OPENROUTER_API_KEY is not set');
    return res.status(500).json({ error: 'API key not configured' });
  }

  const mode = isIntakeConversation(messages) ? 'intake' : 'qa';
  console.log(`[chat] mode=${mode} messages=${messages.length}`);

  /* ── Deterministic first step for intake ──────────────────────────────
     The trigger message "I'd like to get a proposal." is the entire
     conversation on first call. Return Q1 directly — no LLM needed,
     no risk of the model treating it as a Q&A query.
  ─────────────────────────────────────────────────────────────────────── */
  if (mode === 'intake' && messages.length === 1) {
    return res.json({
      reply: 'Good. To put together a relevant proposal, I need a few details. Let us start with your company — what does it do, and what sector is it in?',
      intake_step: 1,
    });
  }

  const systemPrompt = mode === 'intake' ? INTAKE_PROMPT : QA_PROMPT;

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'http://localhost:3000',
        'X-Title': 'CA Shilpi Jain Website',
      },
      body: JSON.stringify({
        model: 'anthropic/claude-sonnet-4-5',
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages,
        ],
        max_tokens: 500,
        temperature: 0.6,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('OpenRouter error:', JSON.stringify(data));
      return res.status(response.status).json({
        error: data.error?.message || 'API request failed',
      });
    }

    const rawReply = data.choices?.[0]?.message?.content;
    if (!rawReply) {
      return res.status(500).json({ error: 'Empty response from model' });
    }

    /* ── Strip and parse intake markers ── */
    const stepMatch     = rawReply.match(/<INTAKE_STEP>(\d+)<\/INTAKE_STEP>/);
    const completeMatch = rawReply.match(/<INTAKE_COMPLETE>([\s\S]*?)<\/INTAKE_COMPLETE>/);

    const reply = rawReply
      .replace(/<INTAKE_STEP>\d+<\/INTAKE_STEP>/g, '')
      .replace(/<INTAKE_COMPLETE>[\s\S]*?<\/INTAKE_COMPLETE>/g, '')
      .trim();

    const result = { reply };

    if (completeMatch) {
      try {
        result.intake_complete = true;
        result.intake_data = JSON.parse(completeMatch[1].trim());
      } catch (e) {
        console.error('Failed to parse INTAKE_COMPLETE JSON:', e.message);
        result.intake_complete = true;
        result.intake_data = {};
      }
    } else if (stepMatch) {
      result.intake_step = parseInt(stepMatch[1], 10);
    }

    res.json(result);

  } catch (err) {
    console.error('Fetch error:', err.message);
    res.status(500).json({ error: 'Failed to reach API' });
  }
};
