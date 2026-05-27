/* ===========================================================================
   content.js — all text + data for the page, in English (en) and Thai (th).
   Edit here to change copy, the knowledge base, the embedding map, etc.
   =========================================================================== */

const CONTENT = {
  /* ---- UI prose, keyed by data-i18n attributes in index.html ---- */
  ui: {
    en: {
      brand: "RAG Explained",
      nav_what: "What", nav_why: "Why", nav_how: "How",
      nav_embed: "Embeddings", nav_demo: "Demo", nav_compare: "Compare", nav_uses: "Uses",

      hero_badge: "✨ Interactive guide",
      hero_title: "RAG, explained playfully",
      hero_sub: "Give an AI a memory it can look things up in. Learn how Retrieval-Augmented Generation works — then try a real retrieval demo, right in your browser.",
      hero_cta_demo: "Try the demo",
      hero_cta_learn: "Learn the basics",
      hero_chip1: "🔍 Retrieval",
      hero_chip2: "🧩 Context",
      hero_chip3: "✨ Grounded answers",

      what_title: "So… what is RAG?",
      what_lead: "A large language model is smart but forgetful — it only knows what it saw during training. RAG lets it look up trusted information first, then answer using what it found.",
      what_r_t: "Retrieval",
      what_r_d: "Search a knowledge source for the passages most relevant to the question.",
      what_a_t: "Augmented",
      what_a_d: "Add those passages to the prompt as fresh, trustworthy context.",
      what_g_t: "Generation",
      what_g_d: "The model writes an answer grounded in that context — and can cite it.",
      what_analogy_title: "An everyday analogy",
      what_analogy: "It's an open-book exam. Instead of memorising everything, the AI is allowed to flip to the right page first, then answer in its own words.",

      why_title: "Why bother? The problems it fixes",
      why_lead: "Plain language models have a few well-known weaknesses. RAG tackles each one by fetching the right text at the moment you ask.",

      how_title: "How it works, step by step",
      how_lead: "The pipeline splits into two phases: prepare your knowledge once (steps 1–4), then answer questions any time (steps 5–8).",
      how_hint: "👆 Tap any step to see what happens.",
      how_detail_default: "Tap a step above to read more about it.",
      how_phase_index: "Index once",
      how_phase_query: "Answer anytime",

      embed_title: "Embeddings: turning meaning into numbers",
      embed_lead: "An embedding model turns each piece of text into a vector — a list of numbers — so that texts with similar meaning land close together. Retrieval is just finding the nearest neighbours.",
      embed_hint: "👆 Click a bubble to see what sits closest to it.",
      embed_pick: "Pick a bubble to explore →",
      embed_closest: "Closest in meaning",
      embed_selected_prefix: "Selected:",
      embed_note: "Heads up: real embeddings come from neural networks and can have hundreds of dimensions. This is a simplified 2-D illustration so the idea is easy to see.",

      demo_title: "Live demo: ask the knowledge base",
      demo_lead: "Meet Bloom, a made-up smart indoor garden. A plain model has never heard of it — but with RAG it can answer accurately from Bloom's product docs below.",
      demo_kb_title: "📚 Knowledge base",
      demo_kb_sub: "Bloom product docs",
      demo_input_label: "Ask a question about Bloom",
      demo_ph: "e.g. Does Bloom work without wifi?",
      demo_search: "Search",
      demo_try: "Try:",
      demo_empty: "Type a question or tap a suggestion to watch retrieval happen. ✨",
      demo_retrieved_title: "🔍 Retrieved passages",
      demo_used_badge: "sent to model",
      demo_prompt_title: "🧩 Prompt sent to the model",
      demo_answers_title: "✨ The difference RAG makes",
      demo_norag: "Without RAG",
      demo_rag: "With RAG",
      demo_sources: "Sources:",
      demo_score: "match",
      demo_note: "Note: to keep this page 100% in your browser with no servers or API keys, the demo ranks text using keyword similarity (TF-IDF). Real RAG uses neural embeddings — but the retrieve → augment → generate flow you see here is exactly the same.",
      demo_prompt_context: "Context:",
      demo_prompt_question: "Question:",
      demo_prompt_instruction: "Answer the question using only the context above. If the answer isn't there, say you don't know. Cite the sources you used.",

      st_token: "Tokenising the question…",
      st_embed: "Turning it into a vector…",
      st_search: "Searching the vector database…",
      st_rank: "Ranking passages by similarity…",
      st_augment: "Adding top passages to the prompt…",
      st_generate: "Generating a grounded answer…",

      compare_title: "RAG vs. the alternatives",
      compare_lead: "Three ways to make an AI useful with your knowledge. They're not mutually exclusive — but RAG is often the fastest, safest place to start.",

      uses_title: "Where RAG shines",
      uses_lead: "Anywhere an AI needs to answer from a specific, changing, or private body of knowledge.",

      footer_made: "Built as an interactive explainer of RAG. 🧠",
      footer_note: "100% static · runs entirely in your browser · no tracking, no API keys.",
      footer_disclaimer: "“Bloom” is a fictional product used for the demo. Educational use only.",

      lang_name: "ไทย"
    },

    th: {
      brand: "เข้าใจ RAG",
      nav_what: "คืออะไร", nav_why: "ทำไม", nav_how: "ทำงานยังไง",
      nav_embed: "เวกเตอร์", nav_demo: "เดโม", nav_compare: "เปรียบเทียบ", nav_uses: "การใช้งาน",

      hero_badge: "✨ คู่มือแบบโต้ตอบ",
      hero_title: "เข้าใจ RAG แบบสนุก ๆ",
      hero_sub: "มอบ ‘ความจำ’ ที่ค้นข้อมูลได้ให้กับ AI มาเรียนรู้ว่า Retrieval-Augmented Generation ทำงานอย่างไร แล้วลองเดโมการค้นคืนข้อมูลจริงได้เลยในเบราว์เซอร์ของคุณ",
      hero_cta_demo: "ลองเดโม",
      hero_cta_learn: "เริ่มจากพื้นฐาน",
      hero_chip1: "🔍 ค้นคืน",
      hero_chip2: "🧩 บริบท",
      hero_chip3: "✨ คำตอบมีที่มา",

      what_title: "แล้ว RAG คืออะไร?",
      what_lead: "โมเดลภาษาขนาดใหญ่นั้นฉลาดแต่ขี้ลืม — มันรู้เฉพาะสิ่งที่เคยเห็นตอนฝึก RAG ช่วยให้มันค้นข้อมูลที่เชื่อถือได้ก่อน แล้วจึงตอบจากสิ่งที่ค้นเจอ",
      what_r_t: "Retrieval (ค้นคืน)",
      what_r_d: "ค้นหาข้อความที่เกี่ยวข้องกับคำถามมากที่สุดจากแหล่งความรู้",
      what_a_t: "Augmented (เสริม)",
      what_a_d: "นำข้อความเหล่านั้นใส่เพิ่มเข้าไปในพรอมป์ เป็นบริบทใหม่ที่เชื่อถือได้",
      what_g_t: "Generation (สร้างคำตอบ)",
      what_g_d: "โมเดลเขียนคำตอบโดยอ้างอิงจากบริบทนั้น และระบุแหล่งที่มาได้",
      what_analogy_title: "เปรียบเทียบง่าย ๆ",
      what_analogy: "มันคือการสอบแบบเปิดหนังสือ แทนที่จะต้องท่องจำทุกอย่าง AI ได้รับอนุญาตให้เปิดไปหน้าที่ถูกต้องก่อน แล้วค่อยตอบด้วยคำพูดของตัวเอง",

      why_title: "ทำไมต้องใช้? ปัญหาที่ RAG แก้ได้",
      why_lead: "โมเดลภาษาเปล่า ๆ มีจุดอ่อนที่รู้กันดีอยู่ไม่กี่ข้อ RAG จัดการทีละข้อด้วยการดึงข้อความที่ถูกต้องมาให้ในตอนที่คุณถาม",

      how_title: "ทำงานอย่างไร ทีละขั้น",
      how_lead: "กระบวนการแบ่งเป็นสองช่วง: เตรียมความรู้ครั้งเดียว (ขั้น 1–4) แล้วตอบคำถามเมื่อไรก็ได้ (ขั้น 5–8)",
      how_hint: "👆 แตะที่ขั้นไหนก็ได้เพื่อดูรายละเอียด",
      how_detail_default: "แตะที่ขั้นด้านบนเพื่ออ่านรายละเอียดเพิ่มเติม",
      how_phase_index: "ทำดัชนีครั้งเดียว",
      how_phase_query: "ตอบได้ตลอด",

      embed_title: "เวกเตอร์ฝัง: เปลี่ยนความหมายให้เป็นตัวเลข",
      embed_lead: "โมเดล embedding จะเปลี่ยนข้อความแต่ละชิ้นให้เป็นเวกเตอร์ — ชุดของตัวเลข — เพื่อให้ข้อความที่มีความหมายใกล้เคียงกันอยู่ใกล้กัน การค้นคืนก็คือการหา ‘เพื่อนบ้านที่ใกล้ที่สุด’ นั่นเอง",
      embed_hint: "👆 คลิกที่ฟองข้อความเพื่อดูว่าอะไรอยู่ใกล้ที่สุด",
      embed_pick: "เลือกฟองข้อความเพื่อสำรวจ →",
      embed_closest: "ใกล้เคียงด้านความหมายที่สุด",
      embed_selected_prefix: "ที่เลือก:",
      embed_note: "หมายเหตุ: เวกเตอร์จริงมาจากโครงข่ายประสาทเทียมและมีได้หลายร้อยมิติ ภาพนี้เป็นการจำลองแบบ 2 มิติเพื่อให้เห็นไอเดียได้ง่าย",

      demo_title: "เดโมสด: ถามจากฐานความรู้",
      demo_lead: "พบกับ Bloom สวนอัจฉริยะในร่มที่สมมติขึ้น โมเดลเปล่า ๆ ไม่เคยรู้จักมันมาก่อน แต่ด้วย RAG มันสามารถตอบได้อย่างแม่นยำจากเอกสารของ Bloom ด้านล่าง",
      demo_kb_title: "📚 ฐานความรู้",
      demo_kb_sub: "เอกสารสินค้า Bloom",
      demo_input_label: "ถามเกี่ยวกับ Bloom",
      demo_ph: "เช่น Bloom ใช้งานได้ไหมถ้าไม่มีไวไฟ?",
      demo_search: "ค้นหา",
      demo_try: "ลองถาม:",
      demo_empty: "พิมพ์คำถามหรือแตะตัวอย่าง เพื่อดูการค้นคืนข้อมูลแบบสด ๆ ✨",
      demo_retrieved_title: "🔍 ข้อความที่ค้นเจอ",
      demo_used_badge: "ส่งให้โมเดล",
      demo_prompt_title: "🧩 พรอมป์ที่ส่งให้โมเดล",
      demo_answers_title: "✨ ความต่างที่ RAG สร้างได้",
      demo_norag: "ไม่มี RAG",
      demo_rag: "มี RAG",
      demo_sources: "แหล่งที่มา:",
      demo_score: "ความเข้ากัน",
      demo_note: "หมายเหตุ: เพื่อให้หน้านี้ทำงานในเบราว์เซอร์ 100% โดยไม่ต้องมีเซิร์ฟเวอร์หรือ API key เดโมนี้จัดอันดับข้อความด้วยความคล้ายของคำสำคัญ (TF-IDF) ส่วน RAG จริงใช้เวกเตอร์จากโครงข่ายประสาทเทียม แต่ลำดับขั้น ค้นคืน → เสริม → สร้างคำตอบ ที่คุณเห็นนี้เหมือนกันทุกประการ",
      demo_prompt_context: "บริบท:",
      demo_prompt_question: "คำถาม:",
      demo_prompt_instruction: "จงตอบคำถามโดยใช้เฉพาะบริบทด้านบนเท่านั้น หากไม่มีคำตอบอยู่ในนั้น ให้บอกว่าไม่ทราบ และให้ระบุแหล่งที่มาที่ใช้",

      st_token: "กำลังแยกคำในคำถาม…",
      st_embed: "กำลังแปลงเป็นเวกเตอร์…",
      st_search: "กำลังค้นในฐานข้อมูลเวกเตอร์…",
      st_rank: "กำลังจัดอันดับตามความคล้าย…",
      st_augment: "กำลังเพิ่มข้อความที่ดีที่สุดเข้าพรอมป์…",
      st_generate: "กำลังสร้างคำตอบที่มีที่มา…",

      compare_title: "RAG เทียบกับทางเลือกอื่น",
      compare_lead: "สามวิธีในการทำให้ AI ใช้ความรู้ของคุณได้ ทั้งสามไม่ได้ขัดกัน แต่ RAG มักเป็นจุดเริ่มต้นที่เร็วและปลอดภัยที่สุด",

      uses_title: "RAG เปล่งประกายตรงไหน",
      uses_lead: "ทุกที่ที่ AI ต้องตอบจากความรู้เฉพาะทาง ที่เปลี่ยนแปลงบ่อย หรือเป็นข้อมูลส่วนตัว",

      footer_made: "จัดทำเป็นสื่อโต้ตอบเพื่ออธิบาย RAG 🧠",
      footer_note: "เป็นเว็บสแตติก 100% · ทำงานในเบราว์เซอร์ทั้งหมด · ไม่มีการติดตาม ไม่ต้องใช้ API key",
      footer_disclaimer: "“Bloom” เป็นสินค้าสมมติที่ใช้สำหรับเดโม เพื่อการศึกษาเท่านั้น",

      lang_name: "EN"
    }
  },

  /* ---- "Why" problem cards ---- */
  why: [
    { icon: "🧠", en: { title: "Hallucination", desc: "Asked something it doesn't know, a model may confidently invent an answer. RAG grounds it in real text." },
                   th: { title: "การมั่ว (Hallucination)", desc: "เมื่อถูกถามสิ่งที่ไม่รู้ โมเดลอาจแต่งคำตอบขึ้นมาอย่างมั่นใจ RAG ยึดคำตอบไว้กับข้อความจริง" } },
    { icon: "📅", en: { title: "Knowledge cutoff", desc: "A model's training stops at a date, so it misses recent news. RAG can read fresh documents." },
                   th: { title: "ความรู้มีวันหมดอายุ", desc: "การฝึกของโมเดลหยุดที่วันหนึ่ง จึงพลาดข่าวล่าสุด RAG อ่านเอกสารใหม่ ๆ ได้" } },
    { icon: "🔒", en: { title: "No private data", desc: "It never saw your company's files. RAG lets it use your private docs without retraining." },
                   th: { title: "ไม่รู้ข้อมูลส่วนตัว", desc: "โมเดลไม่เคยเห็นไฟล์ของบริษัทคุณ RAG ให้มันใช้เอกสารส่วนตัวได้โดยไม่ต้องฝึกใหม่" } },
    { icon: "💸", en: { title: "Costly retraining", desc: "Teaching new facts by retraining is slow and expensive. With RAG you just edit documents." },
                   th: { title: "ฝึกใหม่แพง", desc: "การสอนข้อมูลใหม่ด้วยการฝึกซ้ำนั้นช้าและแพง แต่กับ RAG แค่แก้ไขเอกสารก็พอ" } }
  ],

  /* ---- "How it works" pipeline steps ---- */
  pipeline: [
    { icon: "📄", phase: "index", en: { title: "Collect documents", desc: "Gather the knowledge you want the AI to use: manuals, PDFs, web pages, wiki articles, support tickets — anything text." },
                                  th: { title: "รวบรวมเอกสาร", desc: "รวบรวมความรู้ที่อยากให้ AI ใช้ เช่น คู่มือ ไฟล์ PDF หน้าเว็บ บทความวิกิ ตั๋วซัพพอร์ต — อะไรก็ได้ที่เป็นข้อความ" } },
    { icon: "✂️", phase: "index", en: { title: "Chunk", desc: "Split each document into small passages. Smaller chunks keep each piece focused on one idea, which makes retrieval more precise." },
                                  th: { title: "ตัดเป็นชิ้น (Chunk)", desc: "แบ่งเอกสารแต่ละไฟล์เป็นข้อความสั้น ๆ ชิ้นที่เล็กลงทำให้แต่ละชิ้นโฟกัสที่หนึ่งความคิด ค้นคืนได้แม่นยำขึ้น" } },
    { icon: "🔢", phase: "index", en: { title: "Embed", desc: "Pass each chunk through an embedding model to get a vector — a list of numbers that captures its meaning." },
                                  th: { title: "แปลงเป็นเวกเตอร์ (Embed)", desc: "ส่งแต่ละชิ้นผ่านโมเดล embedding เพื่อให้ได้เวกเตอร์ — ชุดตัวเลขที่จับความหมายของมันไว้" } },
    { icon: "🗄️", phase: "index", en: { title: "Store in a vector DB", desc: "Save the vectors in a database built for similarity search (e.g. FAISS, Pinecone, pgvector, Chroma) so you can find neighbours fast." },
                                  th: { title: "เก็บในฐานข้อมูลเวกเตอร์", desc: "บันทึกเวกเตอร์ในฐานข้อมูลที่ออกแบบมาเพื่อค้นความคล้าย (เช่น FAISS, Pinecone, pgvector, Chroma) เพื่อหาเพื่อนบ้านได้เร็ว" } },
    { icon: "❓", phase: "query", en: { title: "User asks", desc: "A question arrives. It's run through the same embedding model so it lives in the same vector space as your chunks." },
                                  th: { title: "ผู้ใช้ถาม", desc: "คำถามเข้ามา แล้วถูกส่งผ่านโมเดล embedding ตัวเดียวกัน เพื่อให้อยู่ในปริภูมิเวกเตอร์เดียวกับชิ้นข้อมูล" } },
    { icon: "🔍", phase: "query", en: { title: "Retrieve", desc: "Compare the question's vector to every chunk and grab the top-k most similar passages — the nearest neighbours." },
                                  th: { title: "ค้นคืน (Retrieve)", desc: "เทียบเวกเตอร์ของคำถามกับทุกชิ้น แล้วหยิบข้อความที่คล้ายที่สุด k อันดับแรก — เพื่อนบ้านที่ใกล้ที่สุด" } },
    { icon: "🧩", phase: "query", en: { title: "Augment the prompt", desc: "Paste those passages into the prompt as context, alongside the user's question and a short instruction." },
                                  th: { title: "เสริมพรอมป์", desc: "นำข้อความเหล่านั้นใส่ในพรอมป์เป็นบริบท พร้อมกับคำถามของผู้ใช้และคำสั่งสั้น ๆ" } },
    { icon: "✨", phase: "query", en: { title: "Generate", desc: "The model writes its answer using the supplied context, staying grounded in the facts — and it can cite which passages it used." },
                                  th: { title: "สร้างคำตอบ (Generate)", desc: "โมเดลเขียนคำตอบโดยใช้บริบทที่ให้มา ยึดอยู่กับข้อเท็จจริง และระบุได้ว่าใช้ข้อความชิ้นใด" } }
  ],

  /* ---- Embedding map: bubbles grouped into semantic clusters (illustrative 2-D coords 0..1) ---- */
  embedClusters: [
    { id: "animals", color: "#ff6b9d", en: "Animals", th: "สัตว์" },
    { id: "food",    color: "#ffb703", en: "Food",    th: "อาหาร" },
    { id: "space",   color: "#4cc9f0", en: "Space",   th: "อวกาศ" },
    { id: "tech",    color: "#9b5de5", en: "Tech",    th: "เทคโนโลยี" }
  ],
  embedPoints: [
    { c: "animals", x: 0.16, y: 0.22, en: "A dog chasing a ball", th: "หมาวิ่งไล่ลูกบอล" },
    { c: "animals", x: 0.25, y: 0.34, en: "Cute kittens playing", th: "ลูกแมวน่ารักเล่นกัน" },
    { c: "animals", x: 0.30, y: 0.18, en: "Birds singing in trees", th: "นกร้องเพลงบนต้นไม้" },

    { c: "food", x: 0.80, y: 0.20, en: "Fresh homemade pizza", th: "พิซซ่าโฮมเมดร้อน ๆ" },
    { c: "food", x: 0.72, y: 0.33, en: "A bowl of spicy noodles", th: "ก๋วยเตี๋ยวรสเผ็ดหนึ่งชาม" },
    { c: "food", x: 0.86, y: 0.30, en: "Sweet chocolate cake", th: "เค้กช็อกโกแลตหวาน ๆ" },

    { c: "space", x: 0.18, y: 0.80, en: "A rocket launching to space", th: "จรวดทะยานสู่อวกาศ" },
    { c: "space", x: 0.28, y: 0.72, en: "Exploring distant planets", th: "สำรวจดาวเคราะห์อันไกลโพ้น" },
    { c: "space", x: 0.20, y: 0.90, en: "Astronauts on the moon", th: "นักบินอวกาศบนดวงจันทร์" },

    { c: "tech", x: 0.82, y: 0.80, en: "Training a neural network", th: "ฝึกโครงข่ายประสาทเทียม" },
    { c: "tech", x: 0.73, y: 0.72, en: "Writing Python code", th: "เขียนโค้ดภาษา Python" },
    { c: "tech", x: 0.86, y: 0.88, en: "A powerful new computer chip", th: "ชิปคอมพิวเตอร์รุ่นใหม่ที่ทรงพลัง" }
  ],

  /* ---- Demo knowledge base (the fictional "Bloom" product) ---- */
  knowledge: [
    { id: 1,  en: { title: "Overview", text: "Bloom is a smart indoor garden that grows herbs and small vegetables automatically. It controls water, light, and nutrients for you, so even complete beginners can grow fresh food at home." },
              th: { title: "ภาพรวม", text: "Bloom คือสวนอัจฉริยะในร่มที่ปลูกสมุนไพรและผักขนาดเล็กโดยอัตโนมัติ มันควบคุมน้ำ แสง และสารอาหารให้คุณ แม้แต่มือใหม่หัดปลูกก็สามารถปลูกผักสดที่บ้านได้" } },
    { id: 2,  en: { title: "Pricing & plans", text: "The Bloom device costs 149 US dollars. An optional Bloom+ subscription is 5 dollars per month and adds plant recipes, smart reminders, and priority support." },
              th: { title: "ราคาและแพ็กเกจ", text: "อุปกรณ์ Bloom ราคา 149 ดอลลาร์สหรัฐ ส่วนแพ็กเกจเสริม Bloom+ ราคา 5 ดอลลาร์ต่อเดือน เพิ่มสูตรการปลูก การแจ้งเตือนอัจฉริยะ และการช่วยเหลือแบบเร่งด่วน" } },
    { id: 3,  en: { title: "Watering", text: "Bloom waters your plants automatically. It checks the soil moisture every hour and adds water from its 2-litre tank when the soil gets dry, so you only need to refill the tank about once a week." },
              th: { title: "การรดน้ำ", text: "Bloom รดน้ำต้นไม้ให้โดยอัตโนมัติ มันตรวจความชื้นในดินทุกชั่วโมงและเติมน้ำจากถังขนาด 2 ลิตรเมื่อดินแห้ง คุณจึงเติมน้ำในถังเพียงสัปดาห์ละครั้งโดยประมาณ" } },
    { id: 4,  en: { title: "Internet & offline", text: "Bloom works without the internet. Watering and lighting run on the device itself, so your plants are safe even if the wifi goes down. The app needs wifi only to change settings and show statistics." },
              th: { title: "อินเทอร์เน็ตและออฟไลน์", text: "Bloom ทำงานได้แม้ไม่มีอินเทอร์เน็ต การรดน้ำและการให้แสงทำงานบนตัวเครื่องเอง ต้นไม้จึงปลอดภัยแม้ไวไฟจะหลุด แอปต้องใช้ไวไฟเฉพาะตอนเปลี่ยนการตั้งค่าและดูสถิติเท่านั้น" } },
    { id: 5,  en: { title: "Supported plants", text: "Bloom can grow more than 40 plants, including basil, mint, lettuce, cherry tomatoes, and chilli peppers. It cannot grow large plants such as corn or fruit trees." },
              th: { title: "พืชที่รองรับ", text: "Bloom ปลูกพืชได้มากกว่า 40 ชนิด รวมถึงโหระพา สะระแหน่ ผักกาดหอม มะเขือเทศเชอร์รี และพริก แต่ปลูกพืชขนาดใหญ่อย่างข้าวโพดหรือไม้ผลไม่ได้" } },
    { id: 6,  en: { title: "App features", text: "The Bloom app shows each plant's growth stage, sends harvest reminders, and lets you adjust the daily light hours. You can control up to six Bloom gardens from a single account." },
              th: { title: "ฟีเจอร์แอป", text: "แอป Bloom แสดงระยะการเติบโตของพืชแต่ละต้น ส่งการแจ้งเตือนเวลาเก็บเกี่ยว และให้คุณปรับชั่วโมงการให้แสงต่อวันได้ คุณควบคุมสวน Bloom ได้สูงสุด 6 เครื่องจากบัญชีเดียว" } },
    { id: 7,  en: { title: "Grow lights", text: "Bloom has built-in LED grow lights that mimic sunlight. By default they run for 14 hours a day and use very little electricity — about the same as a small light bulb." },
              th: { title: "ไฟปลูกพืช", text: "Bloom มีไฟ LED สำหรับปลูกพืชในตัวที่เลียนแบบแสงอาทิตย์ ค่าเริ่มต้นจะเปิด 14 ชั่วโมงต่อวัน และใช้ไฟน้อยมาก ราว ๆ หลอดไฟดวงเล็กหนึ่งดวง" } },
    { id: 8,  en: { title: "Warranty & returns", text: "Every Bloom comes with a 2-year warranty. If you are not happy with it, you can return it within 30 days for a full refund." },
              th: { title: "การรับประกันและการคืนสินค้า", text: "Bloom ทุกเครื่องมาพร้อมการรับประกัน 2 ปี หากคุณไม่พอใจ สามารถคืนสินค้าได้ภายใน 30 วันเพื่อรับเงินคืนเต็มจำนวน" } },
    { id: 9,  en: { title: "Can't connect", text: "If the Bloom app cannot connect, make sure your phone and Bloom are on the same 2.4GHz wifi network, then hold the power button for 10 seconds to restart it. Bloom does not support 5GHz wifi." },
              th: { title: "เชื่อมต่อไม่ได้", text: "หากแอป Bloom เชื่อมต่อไม่ได้ ให้ตรวจสอบว่าโทรศัพท์และ Bloom อยู่บนเครือข่ายไวไฟ 2.4GHz เดียวกัน แล้วกดปุ่มเปิดปิดค้างไว้ 10 วินาทีเพื่อรีสตาร์ท ทั้งนี้ Bloom ไม่รองรับไวไฟ 5GHz" } },
    { id: 10, en: { title: "Unhealthy plant", text: "If a plant looks yellow or weak, check that the water tank is not empty and that nothing is blocking the light. Adding a Bloom nutrient pod every two weeks also helps keep plants healthy." },
              th: { title: "ต้นไม้ไม่แข็งแรง", text: "หากต้นไม้ดูเหลืองหรืออ่อนแอ ให้ตรวจว่าถังน้ำไม่ว่างเปล่าและไม่มีอะไรบังแสง การใส่พ็อดสารอาหาร Bloom ทุกสองสัปดาห์ก็ช่วยให้พืชแข็งแรงได้" } },
    { id: 11, en: { title: "Power", text: "Bloom plugs into a normal wall outlet and has no battery. During a power cut it pauses, then automatically continues its schedule when the power comes back." },
              th: { title: "ระบบไฟ", text: "Bloom เสียบกับปลั๊กไฟบ้านทั่วไปและไม่มีแบตเตอรี เมื่อไฟดับเครื่องจะหยุดชั่วคราว แล้วทำงานตามตารางต่อโดยอัตโนมัติเมื่อไฟกลับมา" } },
    { id: 12, en: { title: "Shipping", text: "Bloom ships free within the United States and Thailand and usually arrives within 5 to 7 days. It is currently sold online only." },
              th: { title: "การจัดส่ง", text: "Bloom จัดส่งฟรีภายในสหรัฐอเมริกาและประเทศไทย โดยปกติใช้เวลา 5 ถึง 7 วัน ขณะนี้จำหน่ายทางออนไลน์เท่านั้น" } }
  ],

  /* ---- Suggested demo questions ---- */
  questions: [
    { en: "How often do I refill the water tank?", th: "ต้องเติมน้ำในถังบ่อยแค่ไหน?" },
    { en: "Does Bloom work without wifi?",         th: "Bloom ใช้งานได้ไหมถ้าไม่มีไวไฟ?" },
    { en: "How much does Bloom cost?",             th: "Bloom ราคาเท่าไหร่?" },
    { en: "What is the warranty?",                 th: "การรับประกันเป็นอย่างไร?" },
    { en: "Why are my plants turning yellow?",     th: "ทำไมต้นไม้ของฉันถึงเป็นสีเหลือง?" },
    { en: "Can I grow tomatoes?",                  th: "ปลูกมะเขือเทศได้ไหม?" }
  ],

  /* ---- The generic, ungrounded "without RAG" answer ---- */
  noRagAnswer: {
    en: "I don't have specific information about a product called “Bloom”, so I can only guess. Many smart indoor gardens water plants on their own, but I can't confirm the exact tank size, price, or warranty without the product's documentation.",
    th: "ฉันไม่มีข้อมูลเฉพาะเกี่ยวกับสินค้าที่ชื่อ “Bloom” จึงได้แต่คาดเดา สวนอัจฉริยะในร่มหลายรุ่นรดน้ำต้นไม้ได้เอง แต่ฉันไม่สามารถยืนยันขนาดถังน้ำ ราคา หรือการรับประกันที่แน่นอนได้ หากไม่มีเอกสารของสินค้า"
  },

  /* ---- Comparison table ---- */
  compare: {
    headers: {
      en: ["", "Plain LLM", "Fine-tuning", "RAG"],
      th: ["", "LLM เปล่า ๆ", "Fine-tuning", "RAG"]
    },
    rows: [
      { feature: { en: "Uses your private / latest data", th: "ใช้ข้อมูลส่วนตัว / ล่าสุดของคุณ" },
        llm: { en: "❌ No", th: "❌ ไม่ได้" }, ft: { en: "🟡 Frozen at training time", th: "🟡 ค้างไว้ตอนฝึก" }, rag: { en: "✅ Yes, live", th: "✅ ได้ แบบสด" } },
      { feature: { en: "Cost to update knowledge", th: "ต้นทุนในการอัปเดตความรู้" },
        llm: { en: "— Can't", th: "— ทำไม่ได้" }, ft: { en: "💸 High (retrain)", th: "💸 สูง (ต้องฝึกใหม่)" }, rag: { en: "🟢 Low (edit docs)", th: "🟢 ต่ำ (แค่แก้เอกสาร)" } },
      { feature: { en: "Risk of made-up answers", th: "ความเสี่ยงที่จะตอบมั่ว" },
        llm: { en: "🔴 High", th: "🔴 สูง" }, ft: { en: "🟡 Medium", th: "🟡 ปานกลาง" }, rag: { en: "🟢 Low (grounded)", th: "🟢 ต่ำ (มีที่อ้างอิง)" } },
      { feature: { en: "Can cite its sources", th: "อ้างอิงแหล่งที่มาได้" },
        llm: { en: "❌ No", th: "❌ ไม่ได้" }, ft: { en: "❌ No", th: "❌ ไม่ได้" }, rag: { en: "✅ Yes", th: "✅ ได้" } },
      { feature: { en: "Setup effort", th: "ความยุ่งยากในการตั้งค่า" },
        llm: { en: "🟢 Lowest", th: "🟢 น้อยที่สุด" }, ft: { en: "🔴 Highest", th: "🔴 มากที่สุด" }, rag: { en: "🟡 Medium", th: "🟡 ปานกลาง" } }
    ]
  },

  /* ---- Use-case cards ---- */
  useCases: [
    { icon: "💬", en: { title: "Support chatbots", desc: "Answer customer questions straight from your help centre and policy docs." },
                   th: { title: "แชตบอตซัพพอร์ต", desc: "ตอบคำถามลูกค้าโดยตรงจากศูนย์ช่วยเหลือและเอกสารนโยบายของคุณ" } },
    { icon: "📄", en: { title: "Chat with your PDFs", desc: "Drop in contracts, reports, or research papers and ask questions in plain language." },
                   th: { title: "คุยกับไฟล์ PDF", desc: "ใส่สัญญา รายงาน หรืองานวิจัยเข้าไป แล้วถามด้วยภาษาธรรมดา" } },
    { icon: "🏢", en: { title: "Company knowledge base", desc: "Let staff search internal wikis, HR policies, and runbooks by just asking." },
                   th: { title: "ฐานความรู้องค์กร", desc: "ให้พนักงานค้นวิกิภายใน นโยบาย HR และคู่มือการทำงานได้แค่ถาม" } },
    { icon: "👩‍💻", en: { title: "Coding assistants", desc: "Ground answers in your own codebase and docs, not just generic examples." },
                   th: { title: "ผู้ช่วยเขียนโค้ด", desc: "ให้คำตอบอิงกับโค้ดเบสและเอกสารของคุณเอง ไม่ใช่แค่ตัวอย่างทั่ว ๆ ไป" } },
    { icon: "⚖️", en: { title: "Research with citations", desc: "Medical, legal, and finance Q&A where every claim must point to a source." },
                   th: { title: "งานวิจัยที่ต้องมีอ้างอิง", desc: "ถาม-ตอบด้านการแพทย์ กฎหมาย และการเงิน ที่ทุกคำตอบต้องชี้แหล่งที่มาได้" } },
    { icon: "🧰", en: { title: "Personal second brain", desc: "Search your own notes, bookmarks, and journals as a single smart assistant." },
                   th: { title: "สมองที่สองส่วนตัว", desc: "ค้นโน้ต บุ๊กมาร์ก และไดอารีของคุณเองผ่านผู้ช่วยอัจฉริยะตัวเดียว" } }
  ]
};
