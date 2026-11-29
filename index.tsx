import React, { useState, useEffect, useMemo } from 'react';
import {
  Sparkles,
  Compass,
  FlaskConical,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowRight,
  ArrowLeft,
  Globe,
  BookOpen,
  ShieldCheck,
  Database,
  Lightbulb,
  Layers,
  Search,
  Award,
  Users,
  Bot,
  Cpu,
  Code2,
  FileText,
  Copy,
  Check,
  RefreshCw,
  ChevronRight,
  ChevronLeft,
  Zap,
  Target,
  Eye,
  HelpCircle,
  Lock,
  Unlock,
  Server,
  Terminal,
  Microscope,
  GraduationCap,
  ClipboardCheck
} from 'lucide-react';

// ============================================================================
// BILINGUAL CONTENT DICTIONARY (ARABIC WITH ENGLISH TERMS & PURE ENGLISH)
// ============================================================================
const CONTENT = {
  en: {
    dir: 'ltr',
    langName: 'English',
    switchLabel: 'العربية',
    courseBadge: 'RESEARCH METHODS · LECTURE 1 OF 15',
    courseTitle: 'What Is Research?',
    courseSubtitle: 'Knowledge, Originality & Contribution in Computing',
    instructor: 'Dr. Mohammed Merghany Abdelsalam',
    college: 'College of Computer Science & Information Technology',
    xpLabel: 'Research XP',
    progressLabel: 'Mastery',
    navItems: [
      { id: 'hook', label: '0. Hook & Goals' },
      { id: 'pillars', label: '1. 3 Pillars & OECD' },
      { id: 'dikw', label: '2. Data → Wisdom' },
      { id: 'originality', label: '3. Originality' },
      { id: 'lenses', label: '4. Lenses & R&D' },
      { id: 'replication', label: '5. Replication' },
      { id: 'cases', label: '6. Task 1: 8 Cases' },
      { id: 'capstone', label: '7. Capstone & AI' }
    ],
    hero: {
      hookBadge: 'OPENING HOOK QUESTION',
      hookQuestion: 'A chatbot answers your question in five seconds. Is that research?',
      hookPrompt: 'Think for a moment and cast your vote to unlock the analysis:',
      votes: [
        {
          id: 'yes',
          label: 'Yes, it is research',
          emoji: '🤔',
          feedbackTitle: 'Not quite! Here is why:',
          feedbackBody:
            'Getting an instant answer helps YOU learn, but it adds zero new knowledge to the world. Furthermore, a chatbot hides its steps and can hallucinate—it is neither systematic nor verifiable.'
        },
        {
          id: 'no',
          label: 'No, it is not research',
          emoji: '🎯',
          feedbackTitle: 'Spot on! You nailed the core distinction:',
          feedbackBody:
            'Asking a chatbot is personal information retrieval (learning). Scientific research requires a systematic plan, originality, and sharing verified new knowledge that helps others.'
        },
        {
          id: 'depends',
          label: 'It depends on how we use it',
          emoji: '💡',
          feedbackTitle: 'Great critical thinking!',
          feedbackBody:
            'By itself, reading a chatbot answer is NOT research. However, if you systematically test 3 chatbots on 500 Sudanese dialect queries and publish the benchmark results, THAT becomes research!'
        }
      ],
      outcomesTitle: '5 Learning Outcomes for Today',
      outcomesSubtitle: 'Click each outcome as you master it during this interactive lab:',
      outcomes: [
        'Define research using its three key parts (Systematic, Originality, Contribution).',
        'Explain Data, Information, and Knowledge with a concrete computing example.',
        'Classify a study as Basic Research, Applied Research, or Experimental Development.',
        'Identify the four types of originality in a computing study.',
        'Explain why replication and reproducibility matter in science.'
      ]
    },
    pillars: {
      badge: 'MODULE 1 · CORE DEFINITION',
      title: 'The Research Equation & OECD Criteria',
      subtitle: 'Toggle the three essential ingredients below to see what happens when even one piece is missing.',
      equationHint: 'Interactive Lab: Click switches to toggle ingredients ON or OFF',
      ingredients: [
        {
          id: 'systematic',
          title: 'Systematic Process',
          shortDesc: 'A clear, documented plan where others can verify every step.',
          color: 'indigo'
        },
        {
          id: 'originality',
          title: 'Originality',
          shortDesc: 'Something genuinely new—an unexplored question, data use, or context.',
          color: 'amber'
        },
        {
          id: 'contribution',
          title: 'Contribution',
          shortDesc: 'Shared new knowledge that helps developers, researchers, or society.',
          color: 'emerald'
        }
      ],
      outcomesMap: {
        '111': {
          status: 'TRUE SCIENTIFIC RESEARCH',
          badgeColor: 'emerald',
          title: 'All 3 Pillars Present = Scientific Research!',
          desc: 'Example: Testing 3 Arabic speech-to-text models on Sudanese dialect with a clear method, sharing data, code, and results so others can check and build upon them.'
        },
        '110': {
          status: 'INCOMPLETE · KEPT SECRET',
          badgeColor: 'amber',
          title: 'Missing Contribution (Private R&D / Secret)',
          desc: 'You ran a novel, systematic test, but locked the findings inside your company or laptop. Without sharing knowledge, the scientific community gains nothing.'
        },
        '101': {
          status: 'NOT RESEARCH · REPLICATION / TUTORIAL',
          badgeColor: 'sky',
          title: 'Missing Originality (Routine Study / Learning)',
          desc: 'Example: Learning Python from 20 web pages or repeating an existing tutorial cleanly. Only YOU know more afterward; nothing new is added to human knowledge.'
        },
        '011': {
          status: 'UNVERIFIABLE CLAIM',
          badgeColor: 'rose',
          title: 'Missing Systematic Process (Guesswork)',
          desc: 'You claim a new discovery and share it, but without a clear method, controls, or reproducible steps, nobody can trust or verify your claim.'
        },
        other: {
          status: 'NOT SCIENTIFIC RESEARCH',
          badgeColor: 'slate',
          title: 'Missing Multiple Pillars',
          desc: 'Research requires all three pillars working together. Turn on Systematic Process, Originality, and Contribution to complete the formula!'
        }
      },
      compareTitle: 'Study vs. Research: Spot the Difference',
      studyCard: {
        tag: 'PERSONAL LEARNING (STUDY)',
        title: 'Learning Python from 20 Web Pages',
        points: [
          'Only YOU know more after finishing.',
          'Nothing new is added for other people.',
          'Great for skill-building, not scientific research.'
        ]
      },
      researchCard: {
        tag: 'SCIENTIFIC RESEARCH',
        title: 'Benchmarking 3 Arabic ASR Models on Sudanese Dialect',
        points: [
          'Uses a transparent, repeatable evaluation method.',
          'Shares dataset, code, and error metrics openly.',
          'Others can verify and improve upon your work.'
        ]
      },
      oecdTitle: 'OECD Frascati Manual (2015): 5 R&D Criteria',
      oecdSubtitle: 'Click each criterion card to inspect its computing meaning:',
      oecdCriteria: [
        {
          id: 'novel',
          name: 'Novel',
          tagline: 'Aims at new findings',
          detail: 'Must seek discoveries or insights not already solved or documented in existing literature.'
        },
        {
          id: 'creative',
          name: 'Creative',
          tagline: 'Original, non-obvious ideas',
          detail: 'Relies on human ingenuity and new hypotheses rather than routine software maintenance.'
        },
        {
          id: 'uncertain',
          name: 'Uncertain',
          tagline: 'Outcome unknown beforehand',
          detail: 'Before running the experiment, you genuinely do not know whether the hypothesis will succeed or what accuracy you will achieve.'
        },
        {
          id: 'systematic',
          name: 'Systematic',
          tagline: 'Planned & recorded',
          detail: 'Follows an organized protocol with detailed logs of datasets, hyperparameters, and results.'
        },
        {
          id: 'transferable',
          name: 'Transferable',
          tagline: 'Reproducible by others',
          detail: 'Results and methods are documented clearly enough that another lab can reproduce or apply them.'
        }
      ]
    },
    dikw: {
      badge: 'MODULE 2 · MEANING PIPELINE',
      title: 'DIKW Refinery: How Data Becomes Knowledge',
      subtitle: 'Step through the University Login System pipeline from bottom to top by adding Context, Meaning, and Action.',
      pipelineLabel: 'Click a stage or use "Refine Next Stage" to transform raw server logs:',
      nextBtn: 'Refine Next Stage',
      resetBtn: 'Reset Pipeline',
      stages: [
        {
          id: 'data',
          level: 'LEVEL 1 · RAW FACTS',
          name: 'Data',
          transformLabel: 'Raw Server Logs (No Context)',
          example: '50,000 login records: timestamp, user_id, status (success/failure).',
          visualCode: [
            '00:12:04 | usr_8821 | FAIL (401)',
            '00:12:05 | usr_8821 | FAIL (401)',
            '00:12:06 | usr_8821 | FAIL (401)',
            '11:30:15 | usr_1042 | SUCCESS (200)'
          ],
          explanation: 'Raw symbols and logs stored in a database. Accurate, but tells no story yet.'
        },
        {
          id: 'info',
          level: 'LEVEL 2 · + CONTEXT & PATTERNS',
          name: 'Information',
          transformLabel: 'Aggregated Pattern (+ Context)',
          example: '"Failed logins are 14x higher between 00:00 and 04:00 AM than during daytime."',
          visualCode: [
            'Daytime (08:00–18:00): 1.2% fail rate',
            'Midnight (00:00–04:00): 17.8% fail rate',
            'Pattern: Concentrated bursts on student IDs'
          ],
          explanation: 'We grouped and compared the data by time of day, revealing a clear anomaly.'
        },
        {
          id: 'knowledge',
          level: 'LEVEL 3 · + MEANING & CAUSE',
          name: 'Knowledge',
          transformLabel: 'Actionable Insight (+ Meaning)',
          example: '"Automated attackers are brute-forcing student passwords at night. Rate limiting will stop this."',
          visualCode: [
            'Diagnosis: Automated credential stuffing',
            'Hypothesis: Rate limiting (5 tries/min) blocks bots',
            'Impact: Protects 12,000 student accounts'
          ],
          explanation: 'We understand WHY the pattern occurs and how system behavior responds to an intervention.'
        },
        {
          id: 'wisdom',
          level: 'LEVEL 4 · + ETHICAL JUDGMENT',
          name: 'Wisdom',
          transformLabel: 'Human-Centered Policy (+ Values)',
          example: '"Deploy rate limiting at night AND send clear Arabic/English security guidance to students."',
          visualCode: [
            'Policy: Smart rate-limit + CAPTCHA after 3 fails',
            'Communication: Transparent alert to students',
            'Balance: High security without locking out honest users'
          ],
          explanation: 'Applying knowledge responsibly with empathy for real users and institutional context.'
        }
      ],
      quickCheckTitle: 'Quick Check · Peer Instruction (Registration Office)',
      quickCheckSubtitle: 'Classify each sentence from the university registration office into Data, Information, or Knowledge:',
      quickCheckOptions: ['Data', 'Information', 'Knowledge'],
      quickCheckItems: [
        {
          id: 'qc1',
          sentence: '3,000 emails were sent to the registration office this term.',
          correct: 'Data',
          why: 'It is a raw count with no pattern, comparison, or explanation yet.'
        },
        {
          id: 'qc2',
          sentence: '60% of the emails ask about the exact same five registration topics.',
          correct: 'Information',
          why: 'Categorizing and calculating percentages gives structure and pattern to the raw count.'
        },
        {
          id: 'qc3',
          sentence: 'A RAG chatbot grounded in official registrar PDFs can accurately resolve these five topics.',
          correct: 'Knowledge',
          why: 'It connects the pattern to a causal solution and actionable system design.'
        }
      ]
    },
    originality: {
      badge: 'MODULE 3 · NOVELTY & VALUE',
      title: '4 Sources of Originality & Contribution Blueprint',
      subtitle: 'Originality does not require inventing a whole new branch of math. Explore Cryer’s 4 paths in computing:',
      paths: [
        {
          id: 'unknown',
          title: '1. Explore the Unknown',
          badge: 'NEW PHENOMENON',
          question: 'How did Sudanese students use AI chatbots to study during university closures?',
          whyOriginal: 'Nobody has systematically documented student learning strategies under sudden infrastructure and campus disruptions in Sudan.',
          icon: 'compass'
        },
        {
          id: 'unexpected',
          title: '2. Explore the Unexpected',
          badge: 'SURPRISING GAP',
          question: 'An LLM scores 92% in Modern Standard Arabic (MSA) but drops to 41% on Gulf dialect. Why?',
          whyOriginal: 'Investigating an unexpected performance drop uncovers tokenization or training-corpus biases that advance NLP.',
          icon: 'zap'
        },
        {
          id: 'newdata',
          title: '3. Use Data in a New Way',
          badge: 'FRESH LENS ON OPEN DATA',
          question: 'Use an existing open dataset of Arabic tweets to measure public trust in e-government services.',
          whyOriginal: 'The tweets already existed, but repurposing them with sentiment & trust indicators creates new socio-technical insight.',
          icon: 'database'
        },
        {
          id: 'newcontext',
          title: '4. Tools in a New Context',
          badge: 'CONTEXT ADAPTATION',
          question: 'Adapt a RAG chatbot architecture built for English IT support to Arabic university student services.',
          whyOriginal: 'Transferring a method into Arabic morphology, dialects, and local academic rules reveals new engineering challenges and solutions.',
          icon: 'cpu'
        }
      ],
      contribTitle: 'The 3-Question Contribution Validator',
      contribSubtitle: 'Every solid research contribution must clearly answer these three questions:',
      contribQuestions: [
        {
          num: 'Q1',
          q: 'What is new?',
          a: 'The specific knowledge, benchmark, model insight, or proof your study adds to the world.'
        },
        {
          num: 'Q2',
          q: 'Who can use it?',
          a: 'Software developers, students, a ministry, hospital IT teams, or fellow researchers.'
        },
        {
          num: 'Q3',
          q: 'How can others check it?',
          a: 'A transparent methodology, evaluation metrics, shared dataset, and reproducible code.'
        }
      ],
      goldenRuleTitle: 'GOLDEN RULE · REMEMBER ALL SEMESTER',
      goldenRuleText: '“Building software is NOT research by itself. It becomes research when it answers a research question with a systematic method and shares new knowledge.”',
      goldenRuleSub: 'Adding to your own knowledge is learning. Adding to the world’s knowledge is research.'
    },
    lenses: {
      badge: 'MODULE 4 · CLASSIFYING STUDIES',
      title: 'Three Lenses & OECD R&D Purposes',
      subtitle: 'Inspect any computing paper through three analytical lenses (Ramesh, Glass & Vessey):',
      threeLenses: [
        {
          num: 'Lens 1',
          name: 'Field (Where)',
          desc: 'Where the topic sits in the taxonomy.',
          example: 'AI → Natural Language Processing → Arabic Dialect Identification'
        },
        {
          num: 'Lens 2',
          name: 'Method (How)',
          desc: 'How you gather evidence and answer the question.',
          example: 'Controlled Experiment, Survey, Case Study, Mathematical Proof, Design Science'
        },
        {
          num: 'Lens 3',
          name: 'Purpose (Why)',
          desc: 'Why you are conducting the investigation (OECD Frascati types).',
          example: 'Basic Research, Applied Research, or Experimental Development'
        }
      ],
      purposesTitle: 'Interactive Purpose Classifier (OECD Frascati)',
      purposesSubtitle: 'Select an R&D purpose to inspect its goal and computing example:',
      purposes: [
        {
          id: 'basic',
          name: 'Basic Research',
          aim: 'Gain new theoretical knowledge with no immediate commercial product in mind.',
          example: 'Proving a tighter mathematical upper bound on the runtime of a graph scheduling algorithm.',
          tag: 'Theory & Foundations'
        },
        {
          id: 'applied',
          name: 'Applied Research',
          aim: 'Acquire new knowledge directed toward a specific practical goal or problem.',
          example: 'Testing which interactive anti-phishing training reduces link clicks among bank employees.',
          tag: 'Practical Problem-Solving'
        },
        {
          id: 'dev',
          name: 'Experimental Development',
          aim: 'Draw on existing research knowledge to build and evaluate new or improved systems.',
          example: 'Designing, building, and systematically evaluating an Arabic RAG chatbot for university student services.',
          tag: 'System Building + Evaluation'
        }
      ]
    },
    replication: {
      badge: 'MODULE 5 · SCIENTIFIC TRUST',
      title: 'Replication Trail: The 1989 Cold Fusion Story',
      subtitle: 'One exciting result is never enough. Step through the 30-year timeline to see how replication protects science from honest mistakes:',
      timeline: [
        {
          year: '1989',
          title: 'The Extraordinary Claim',
          actors: 'Fleischmann & Pons (Electrochemists)',
          summary: 'Announced nuclear fusion at room temperature ("Cold Fusion") in a tabletop palladium cell—promising nearly limitless clean energy.',
          status: 'Unverified Claim',
          statusColor: 'amber',
          lesson: 'Extraordinary claims require independent verification before becoming accepted scientific knowledge.'
        },
        {
          year: '1989–1995',
          title: 'Global Labs Try to Replicate',
          actors: 'Physics & Chemistry Labs Worldwide',
          summary: 'Dozens of labs followed the published setup. Most could not reproduce the excess heat or neutron measurements.',
          status: 'Failed Replication',
          statusColor: 'rose',
          lesson: 'When independent teams cannot repeat a result under the same conditions, the claim fails the scientific filter.'
        },
        {
          year: '2019',
          title: 'Careful Retest in Nature',
          actors: 'Berlinguette et al. (Google & University Team)',
          summary: 'A multi-university & Google team spent years retesting cold fusion with modern sensors. Result: No evidence of fusion—but valuable new discoveries in materials science!',
          status: 'Constructive Knowledge',
          statusColor: 'emerald',
          lesson: 'A failed replication is STILL valuable new knowledge! It saves others wasted effort and uncovers hidden variables.'
        }
      ],
      repVsRepro: [
        {
          term: 'Replication',
          desc: 'Independent researchers repeat your study (often with new data or setups) to check if the finding holds up.'
        },
        {
          term: 'Reproducibility',
          desc: 'Sharing your exact code, dataset, random seeds, and method so another person gets the exact same numbers.'
        }
      ],
      searchToolsTitle: 'Modern Literature Search Trail Tools',
      searchToolsNote: 'Search tools evolve (old 2007 tools like Scirus & Windows Live Academic are gone), but core habits stay: exact phrases, "Cited by" trails, and checking the original DOI.',
      tools: ['Google Scholar', 'OpenAlex', 'Semantic Scholar', 'Scopus', 'Web of Science', 'DBLP', 'arXiv']
    },
    cases: {
      badge: 'MODULE 6 · GAMIFIED CHALLENGE',
      title: 'Task 1: Is This Research? (All 8 Cases)',
      subtitle: 'Analyze each computing scenario from the lecture. Decide whether it is Research, Not Research, or Partly, and earn +25 XP per case!',
      options: [
        { id: 'research', label: 'Research' },
        { id: 'partly', label: 'Partly' },
        { id: 'not', label: 'Not Research' }
      ],
      items: [
        {
          id: 'A',
          text: 'A student reads 15 articles about cloud computing and writes a summary for a class.',
          answer: 'not',
          purpose: 'Personal Learning (Study)',
          missing: 'Originality & Contribution',
          explanation: 'Reading and summarizing existing papers builds personal knowledge, not new knowledge for the world.'
        },
        {
          id: 'B',
          text: 'A team builds an online shop for a store in Omdurman. They deliver it. They do not test or evaluate anything.',
          answer: 'not',
          purpose: 'Routine Software Engineering',
          missing: 'Systematic Evaluation & Contribution',
          explanation: 'Remember the golden rule: building software alone is engineering delivery, not research, without a research question and systematic evaluation.'
        },
        {
          id: 'C',
          text: 'A researcher compares three Arabic speech-to-text models on 500 Sudanese-dialect sentences. She shares results, data (with consent), and code.',
          answer: 'research',
          purpose: 'Applied Research',
          missing: 'None — All 3 Pillars Present!',
          explanation: 'Systematic benchmark + clear originality (Sudanese dialect evaluation) + open contribution (shared data, code, and findings).'
        },
        {
          id: 'D',
          text: 'A team proves a new upper bound on the running time of a graph algorithm.',
          answer: 'research',
          purpose: 'Basic Research',
          missing: 'None — Mathematical Proof',
          explanation: 'Research does not require empirical datasets! A formal mathematical proof is a rigorous systematic method producing original theoretical knowledge.'
        },
        {
          id: 'E',
          text: 'A Saudi bank’s IT team sends fake phishing emails to staff for training. Results stay inside the bank.',
          answer: 'partly',
          purpose: 'Internal Operations (Unshared Applied Study)',
          missing: 'Contribution (Knowledge Not Shared)',
          explanation: 'It uses a systematic test, but keeping all findings confidential inside one organization means no new knowledge is contributed to the broader community.'
        },
        {
          id: 'F',
          text: 'A student asks a chatbot to write a literature review on blockchain. He submits it with the chatbot’s references, unchecked.',
          answer: 'not',
          purpose: 'Academic Misconduct / Unverified Output',
          missing: 'Systematic Process, Originality & Verification',
          explanation: 'Chatbots fabricate citations and lack a systematic search protocol. Submitting unchecked AI output violates scientific integrity.'
        },
        {
          id: 'G',
          text: 'A team designs a RAG chatbot for student services, then tests it with 40 students for accuracy and satisfaction.',
          answer: 'research',
          purpose: 'Experimental Development',
          missing: 'None (assuming methods & results are shared)',
          explanation: 'Unlike Case B, this team pairs system building with a structured evaluation of accuracy and user satisfaction to generate transferable insights.'
        },
        {
          id: 'H',
          text: 'A lab repeats a published machine learning result with the authors’ code, gets lower accuracy, and publishes why.',
          answer: 'research',
          purpose: 'Applied / Replication Research',
          missing: 'None — Valuable Replication!',
          explanation: 'Diagnosing why a published ML model fails to reproduce and publishing the root cause is high-value scientific contribution.'
        }
      ]
    },
    capstone: {
      badge: 'MODULE 7 · YOUR RESEARCH LAUNCHPAD',
      title: 'AI Ethics Rules & 10-Box Team Contribution Canvas',
      subtitle: 'Use AI as an assistant—never as an author—and draft your team’s first research idea right here.',
      aiTitle: 'AI-Use Boundary (ACM, IEEE & COPE Standards)',
      aiAllowedTitle: 'ALLOWED (Disclose in AI Form)',
      aiAllowed: [
        'Explain difficult concepts or papers to help you learn.',
        'Suggest search keywords and synonyms.',
        'Fix grammar and clarity in paragraphs YOU drafted.'
      ],
      aiForbiddenTitle: 'STRICTLY FORBIDDEN',
      aiForbidden: [
        'Write literature reviews or generate fake references.',
        'Invent, alter, or fabricate research data.',
        'List an AI tool as a co-author of your paper.'
      ],
      canvasTitle: 'Interactive Task 2: Team Contribution Canvas (10 Boxes)',
      canvasSubtitle: 'Fill in your team’s draft idea. Your inputs stay saved even if you switch between Arabic and English!',
      copyBtn: 'Copy Canvas Summary',
      copiedBtn: 'Copied to Clipboard!',
      canvasFields: [
        { key: 'team', label: '1. Team Name & Members', placeholder: 'e.g., Nile NLP Team — Sara, Ahmed, Tariq' },
        { key: 'area', label: '2. Broad Computing Area', placeholder: 'e.g., Natural Language Processing / Cybersecurity' },
        { key: 'problem', label: '3. One-Sentence Problem', placeholder: 'e.g., University students struggle to get accurate answers on registration rules.' },
        { key: 'who', label: '4. Who Has This Problem?', placeholder: 'e.g., Undergraduate students and academic advisors' },
        { key: 'dikw', label: '5. Data → Information → Knowledge', placeholder: 'e.g., 3,000 FAQ logs → Top 10 bottlenecks → Automated policy retrieval' },
        { key: 'purpose', label: '6. Purpose (Basic / Applied / Dev)', placeholder: 'e.g., Experimental Development' },
        { key: 'originality', label: '7. Area of Originality (Cryer)', placeholder: 'e.g., Tools in a new context (Arabic academic regulations)' },
        { key: 'contribution', label: '8. Draft Contribution Statement', placeholder: 'e.g., An evaluated bilingual RAG assistant reducing query time by 60%.' },
        { key: 'replicate', label: '9. What Others Need to Replicate It', placeholder: 'e.g., Anonymized Q&A test set, prompt templates, evaluation rubric' },
        { key: 'aiSigned', label: '10. AI Rules Read & Agreed (Initials)', placeholder: 'e.g., S.M., A.K., T.O. — Agreed' }
      ],
      exitTitle: 'Exit Ticket & Before Lecture 2 Checklist',
      exitItems: [
        'Read Oates et al. [2], Chapter 2 — write 5 lines (1 new idea + 1 question).',
        'Finalize Team Charter (roles, weekly meeting time, conflict rule).',
        'Sign the Team AI-Use Agreement.',
        'Prepare 3 candidate topic areas with draft contribution statements.'
      ]
    }
  },

  // ==========================================================================
  // ARABIC CONTENT (CLEAR ARABIC + PRESERVED ENGLISH TECHNICAL TERMS)
  // ==========================================================================
  ar: {
    dir: 'rtl',
    langName: 'العربية',
    switchLabel: 'English',
    courseBadge: 'مناهج البحث العلمي · المحاضرة 1 من 15',
    courseTitle: 'ما هو البحث العلمي؟',
    courseSubtitle: 'المعرفة (Knowledge)، الأصالة (Originality)، والإسهام المعرفي (Contribution) في الحوسبة',
    instructor: 'د. محمد ميرغني عبد السلام',
    college: 'كلية علوم الحاسوب وتقانة المعلومات',
    xpLabel: 'نقاط الخبرة (XP)',
    progressLabel: 'نسبة الإتقان',
    navItems: [
      { id: 'hook', label: '0. سؤال البداية والأهداف' },
      { id: 'pillars', label: '1. أركان البحث و OECD' },
      { id: 'dikw', label: '2. البيانات ← المعرفة' },
      { id: 'originality', label: '3. الأصالة والإسهام' },
      { id: 'lenses', label: '4. العدسات وأنواع R&D' },
      { id: 'replication', label: '5. تكرار الدراسة' },
      { id: 'cases', label: '6. تحدي الحالات الثماني' },
      { id: 'capstone', label: '7. مشروع التخرج و AI' }
    ],
    hero: {
      hookBadge: 'سؤال العصف الذهني الافتتاحي (HOOK QUESTION)',
      hookQuestion: 'روبوت دردشة (Chatbot) يجيب عن سؤالك في خمس ثوانٍ. هل يُعدّ هذا بحثاً علمياً؟',
      hookPrompt: 'فكّر لثوانٍ واختر إجابتك لكشف التحليل العلمي الفوري:',
      votes: [
        {
          id: 'yes',
          label: 'نعم، يُعدّ بحثاً علمياً',
          emoji: '🤔',
          feedbackTitle: 'ليس دقيقاً! إليك السبب العلمي:',
          feedbackBody:
            'الحصول على إجابة سريعة يساعدك أنت على التعلّم الشخصي (Learning)، لكنه لا يضيف معرفة جديدة للعالم. كما أن روبوت الدردشة يُخفي خطواته وقد يختلق معلومات (Hallucination)، لذا فهو ليس منهجياً ولا قابلاً للتحقق.'
        },
        {
          id: 'no',
          label: 'لا، ليس بحثاً علمياً',
          emoji: '🎯',
          feedbackTitle: 'إجابة دقيقة! لقد التقطت الجوهر:',
          feedbackBody:
            'سؤال روبوت الدردشة هو مجرد استرجاع للمعلومات وتعلّم شخصي. البحث العلمي يتطلب خطة منهجية (Systematic Process)، وأصالة (Originality)، ومشاركة معرفة جديدة موثوقة تفيد الآخرين.'
        },
        {
          id: 'depends',
          label: 'يعتمد على طريقة استخدامنا له',
          emoji: '💡',
          feedbackTitle: 'تفكير نقدي ممتاز!',
          feedbackBody:
            'مجرد قراءة إجابة الروبوت ليست بحثاً. ولكن إذا قمت باختبار 3 نماذج لغوية بشكل منهجي على 500 سؤال باللهجة السودانية ونشرت النتائج والبيانات، فهذا يصبح بحثاً علمياً حقيقياً!'
        }
      ],
      outcomesTitle: 'مخرجات التعلّم الخمسة لمحاضرة اليوم',
      outcomesSubtitle: 'انقر على كل مخرج تعليمي لتحديد ما أتقنته أثناء تصفحك التفاعلي:',
      outcomes: [
        'تعريف البحث العلمي (Research) باستخدام أركانه الثلاثة الأساسية.',
        'شرح الفرق بين البيانات (Data) والمعلومات (Information) والمعرفة (Knowledge) بمثال حوسبي.',
        'تصنيف أي دراسة إلى: بحث أساسي (Basic) أو تطبيقي (Applied) أو تطوير تجريبي (Experimental Development).',
        'تحديد مصادر الأصالة (Originality) الأربعة في الدراسات الحاسوبية.',
        'تفسير أهمية تكرار الدراسة (Replication) وقابلية إعادة الإنتاج (Reproducibility) في العلم.'
      ]
    },
    pillars: {
      badge: 'الوحدة 1 · التعريف الجوهري',
      title: 'معادلة البحث العلمي ومعايير منظمة (OECD)',
      subtitle: 'جرّب تشغيل وإيقاف الأركان الثلاثة أدناه لتكتشف ماذا يحدث عند غياب أي ركن منها:',
      equationHint: 'مختبر تفاعلي: انقر على المفاتيح لتفعيل أو تعطيل كل ركن',
      ingredients: [
        {
          id: 'systematic',
          title: 'عملية منهجية (Systematic Process)',
          shortDesc: 'خطة واضحة وموثقة تتيح للآخرين فحص والتحقق من كل خطوة.',
          color: 'indigo'
        },
        {
          id: 'originality',
          title: 'الأصالة (Originality)',
          shortDesc: 'تقديم شيء جديد فعلاً: سؤال غير مستكشف، بيانات جديدة، أو سياق مختلف.',
          color: 'amber'
        },
        {
          id: 'contribution',
          title: 'الإسهام المعرفي (Contribution)',
          shortDesc: 'معرفة جديدة منشورة ومُشاركة تساعد المطورين والباحثين والمجتمع.',
          color: 'emerald'
        }
      ],
      outcomesMap: {
        '111': {
          status: 'بحث علمي حقيقي (TRUE RESEARCH)',
          badgeColor: 'emerald',
          title: 'اكتمال الأركان الثلاثة = بحث علمي متكامل!',
          desc: 'مثال: اختبار 3 نماذج لتحويل الصوت إلى نص (Speech-to-Text) على اللهجة السودانية بمنهجية واضحة، ومشاركة البيانات والكود والنتائج ليتمكن الآخرون من فحصها والبناء عليها.'
        },
        '110': {
          status: 'غير مكتمل · معرفة حبيسة',
          badgeColor: 'amber',
          title: 'ينقصه الإسهام المعرفي (Contribution)',
          desc: 'قمت بتجربة منهجية ومبتكرة، لكنك أبقيت النتائج سرية داخل جهازك أو شركتك. بدون مشاركة المعرفة، لم يستفد المجتمع العلمي شيئاً.'
        },
        '101': {
          status: 'ليس بحثاً · تعلّم شخصي (Study)',
          badgeColor: 'sky',
          title: 'تنقصه الأصالة (Originality)',
          desc: 'مثال: تعلّم لغة بايثون (Python) من 20 صفحة ويب. أنت فقط ازددت علماً، لكن لم يُضف أي جديد للمعرفة الإنسانية.'
        },
        '011': {
          status: 'ادعاء غير موثوق (Unverified)',
          badgeColor: 'rose',
          title: 'تنقصه العملية المنهجية (Systematic Process)',
          desc: 'تدّعي اكتشافاً جديداً وتنشره، لكن بدون منهجية واضحة أو خطوات قابلة للتحقق، لا يستطيع أحد الوثوق بنتائجك.'
        },
        other: {
          status: 'ليس بحثاً علمياً',
          badgeColor: 'slate',
          title: 'غياب عدة أركان أساسية',
          desc: 'البحث العلمي يتطلب اجتماع الأركان الثلاثة معاً. قم بتفعيل العملية المنهجية والأصالة والإسهام المعرفي لإكمال المعادلة!'
        }
      },
      compareTitle: 'الدراسة الشخصية (Study) مقابل البحث العلمي (Research)',
      studyCard: {
        tag: 'تعلّم شخصي (STUDY)',
        title: 'تعلّم لغة Python من 20 صفحة ويب',
        points: [
          'أنت وحدك من يكتسب معرفة إضافية بعد الانتهاء.',
          'لا يُضاف أي جديد للآخرين أو للمجتمع العلمي.',
          'ممتاز لبناء المهارات، لكنه ليس بحثاً علمياً.'
        ]
      },
      researchCard: {
        tag: 'بحث علمي (RESEARCH)',
        title: 'مقارنة 3 نماذج عربية للتعرف على الكلام باللهجة السودانية',
        points: [
          'تتبع منهجية تقييم واضحة وقابلة للتكرار.',
          'تشارك مجموعة البيانات (Dataset) والكود والنتائج للجميع.',
          'يمكن للباحثين الآخرين التحقق منها وتطويرها.'
        ]
      },
      oecdTitle: 'دليل فراسكاتي (OECD Frascati Manual 2015): معايير R&D الخمسة',
      oecdSubtitle: 'انقر على كل معيار لاستكشاف معناه في علوم الحاسوب:',
      oecdCriteria: [
        {
          id: 'novel',
          name: 'جديد / مبتكر (Novel)',
          tagline: 'يهدف إلى نتائج جديدة',
          detail: 'يسعى لاكتشافات أو رؤى غير محلولة أو موثقة مسبقاً في الأدبيات العلمية.'
        },
        {
          id: 'creative',
          name: 'إبداعي (Creative)',
          tagline: 'أفكار أصيلة غير بديهية',
          detail: 'يعتمد على الابتكار البشري وصياغة فرضيات جديدة بدلاً من الصيانة البرمجية الروتينية.'
        },
        {
          id: 'uncertain',
          name: 'غير مؤكد النتيجة (Uncertain)',
          tagline: 'النتيجة مجهولة مسبقاً',
          detail: 'قبل بدء التجربة، لا تعرف مسبقاً هل ستنجح فرضيتك أو ما هي دقة النموذج التي ستحصل عليها.'
        },
        {
          id: 'systematic',
          name: 'منهجي (Systematic)',
          tagline: 'مخطط ومُسجّل بدقة',
          detail: 'يتبع بروتوكولاً منظماً مع توثيق دقيق للبيانات والمعاملات (Hyperparameters) والنتائج.'
        },
        {
          id: 'transferable',
          name: 'قابل للنقل والتكرار (Transferable)',
          tagline: 'يمكن للآخرين إعادة إنتاجه',
          detail: 'تُوثّق النتائج والخطوات بوضوح يمكّن أي مختبر آخر من إعادة إنتاجها أو البناء عليها.'
        }
      ]
    },
    dikw: {
      badge: 'الوحدة 2 · مصفاة المعنى',
      title: 'هرم (DIKW): كيف تتحول البيانات إلى معرفة وحكمة؟',
      subtitle: 'تدرّج من الأسفل إلى الأعلى في مثال نظام تسجيل الدخول الجامعي عبر إضافة السياق والمعنى والقرار:',
      pipelineLabel: 'انقر على أي مرحلة أو اضغط "انتقل للمرحلة التالية" لمعالجة سجلات الخادم:',
      nextBtn: 'انتقل للمرحلة التالية',
      resetBtn: 'إعادة الضبط',
      stages: [
        {
          id: 'data',
          level: 'المستوى 1 · حقائق خام',
          name: 'البيانات (Data)',
          transformLabel: 'سجلات خادم خام (بدون سياق)',
          example: '50,000 سجل دخول: الوقت (Timestamp)، اسم المستخدم، والحالة (نجاح أو فشل).',
          visualCode: [
            '00:12:04 | usr_8821 | FAIL (401)',
            '00:12:05 | usr_8821 | FAIL (401)',
            '00:12:06 | usr_8821 | FAIL (401)',
            '11:30:15 | usr_1042 | SUCCESS (200)'
          ],
          explanation: 'رموز وسجلات خام محفوظة في قاعدة البيانات؛ دقيقة لكنها لا تروي قصة بعد.'
        },
        {
          id: 'info',
          level: 'المستوى 2 · + السياق والأنماط',
          name: 'المعلومات (Information)',
          transformLabel: 'نمط مُجمّع (+ سياق زمني)',
          example: '«محاولات الدخول الفاشلة ترتفع بمقدار 14 ضعفاً بعد منتصف الليل مقارنة بالنهار.»',
          visualCode: [
            'النهار (08:00–18:00): نسبة الفشل 1.2%',
            'منتصف الليل (00:00–04:00): نسبة الفشل 17.8%',
            'النمط: هجمات مركزة على أرقام الطلاب'
          ],
          explanation: 'قمنا بتجميع البيانات ومقارنتها حسب الوقت، مما كشف نمطاً غير طبيعي واضحاً.'
        },
        {
          id: 'knowledge',
          level: 'المستوى 3 · + المعنى والتفسير',
          name: 'المعرفة (Knowledge)',
          transformLabel: 'رؤية قابلة للتنفيذ (+ فهم السبب)',
          example: '«المهاجمون يخمنون كلمات المرور ليلاً آلياً. تقييد معدل المحاولات (Rate Limiting) سيوقف ذلك.»',
          visualCode: [
            'التشخيص: هجوم تخمين آلي (Brute-force)',
            'الفرضية: تقييد المحاولات (5/دقيقة) يوقف البوتات',
            'الأثر: حماية 12,000 حساب جامعي'
          ],
          explanation: 'فهمنا لماذا يحدث هذا النمط وكيف سيستجيب النظام للتدخل التقني.'
        },
        {
          id: 'wisdom',
          level: 'المستوى 4 · + التقدير الحكيم',
          name: 'الحكمة (Wisdom)',
          transformLabel: 'سياسة متوازنة (+ مراعاة الإنسان)',
          example: '«تفعيل تقييد المحاولات (Rate Limiting) ليلاً مع إرسال رسالة توعوية واضحة للطلاب تشرح السبب.»',
          visualCode: [
            'السياسة: تقييد ذكي + تحقق بعد 3 محاولات',
            'التواصل: تنبيه شفاف للطلاب بالعربية والإنجليزية',
            'التوازن: أمان عالٍ دون حظر الطلاب النظاميين'
          ],
          explanation: 'تطبيق المعرفة بمسؤولية تراعي تجربة المستخدمين وسياق المؤسسة التعليمية.'
        }
      ],
      quickCheckTitle: 'اختبار سريع · تعلّم الأقران (مكتب المسجل)',
      quickCheckSubtitle: 'صنّف كل جملة من مكتب تسجيل الطلاب إلى: بيانات (Data) أو معلومات (Information) أو معرفة (Knowledge):',
      quickCheckOptions: ['Data', 'Information', 'Knowledge'],
      quickCheckItems: [
        {
          id: 'qc1',
          sentence: 'تم إرسال 3,000 رسالة بريد إلكتروني إلى مكتب المسجل هذا الفصل الدراسي.',
          correct: 'Data',
          why: 'مجرد رقم خام إجمالي بدون تصنيف أو مقارنة أو تفسير.'
        },
        {
          id: 'qc2',
          sentence: '60% من الرسائل تسأل عن نفس المواضيع الخمسة المتكررة.',
          correct: 'Information',
          why: 'تصنيف الرسائل وحساب النسب المئوية أعطى بنية ونمطاً واضحاً للأرقام.'
        },
        {
          id: 'qc3',
          sentence: 'روبوت محادثة (Chatbot) يعتمد على اللوائح الرسمية يمكنه الإجابة بدقة عن هذه المواضيع الخمسة.',
          correct: 'Knowledge',
          why: 'ربط النمط المكتشف بحل تقني وسبب عملي قابل للتطبيق.'
        }
      ]
    },
    originality: {
      badge: 'الوحدة 3 · الجِدّة والقيمة العلمية',
      title: 'مصادر الأصالة (Originality) الأربعة وخارطة الإسهام',
      subtitle: 'الأصالة لا تعني اختراع فرع جديد من الرياضيات! استكشف مسارات (Cryer) الأربعة في الحوسبة:',
      paths: [
        {
          id: 'unknown',
          title: '1. استكشاف المجهول (Explore the Unknown)',
          badge: 'ظاهرة غير مدروسة',
          question: 'كيف استخدم الطلاب السودانيون روبوتات الذكاء الاصطناعي للدراسة أثناء إغلاق الجامعات؟',
          whyOriginal: 'لم يوثّق أحد بشكل منهجي استراتيجيات تعلّم الطلاب تحت ظروف انقطاع الدراسة والبنية التحتية في السودان.',
          icon: 'compass'
        },
        {
          id: 'unexpected',
          title: '2. استكشاف غير المتوقع (Explore the Unexpected)',
          badge: 'فجوة مفاجئة',
          question: 'نموذج لغوي (LLM) يحقق 92% في العربية الفصحى لكنه ينخفض إلى 41% في اللهجة الخليجية. لماذا؟',
          whyOriginal: 'تحليل التراجع المفاجئ في الأداء يكشف تحيزات الترميز (Tokenization) أو بيانات التدريب ويطور مجال NLP.',
          icon: 'zap'
        },
        {
          id: 'newdata',
          title: '3. استخدام البيانات بطريقة جديدة (New Data Use)',
          badge: 'عدسة جديدة لبيانات متاحة',
          question: 'استخدام مجموعة بيانات مفتوحة لتغريدات عربية لقياس ثقة الجمهور في خدمات الحكومة الإلكترونية.',
          whyOriginal: 'التغريدات موجودة مسبقاً، لكن إعادة توظيفها بمؤشرات الثقة يولّد معرفة اجتماعية وتقنية جديدة.',
          icon: 'database'
        },
        {
          id: 'newcontext',
          title: '4. أدوات في سياق جديد (Tools in a New Context)',
          badge: 'تكييف تقني لسياق جديد',
          question: 'تطبيق روبوت (RAG Chatbot) صُمم للدعم التقني بالإنجليزية ليخدم شؤون الطلاب باللغة العربية.',
          whyOriginal: 'نقل التقنية إلى الصرف العربي واللوائح الأكاديمية المحلية يكشف تحديات هندسية وحلولاً جديدة.',
          icon: 'cpu'
        }
      ],
      contribTitle: 'مدقق الإسهام المعرفي (Contribution): الأسئلة الثلاثة',
      contribSubtitle: 'أي إسهام بحثي رصين يجب أن يجيب بوضوح عن هذه الأسئلة الثلاثة:',
      contribQuestions: [
        {
          num: 'س1',
          q: 'ما الجديد؟ (What is new?)',
          a: 'المعرفة المحددة، أو المعيار المرجعي (Benchmark)، أو الاكتشاف الذي تضيفه دراستك للعالم.'
        },
        {
          num: 'س2',
          q: 'من يستفيد منه؟ (Who can use it?)',
          a: 'المطورون، الطلاب، وزارة، فرق تقنية المعلومات في المستشفيات، أو الباحثون الآخرون.'
        },
        {
          num: 'س3',
          q: 'كيف يتحقق الآخرون منه؟ (How can others check it?)',
          a: 'منهجية شفافة، مقاييس تقييم دقيقة، بيانات متاحة، وكود برمجي قابل للتشغيل.'
        }
      ],
      goldenRuleTitle: 'القاعدة الذهبية · تذكّرها طوال الفصل الدراسي',
      goldenRuleText: '«بناء البرمجيات (Building Software) ليس بحثاً علمياً بحد ذاته؛ بل يصبح بحثاً عندما يجيب عن سؤال بحثي بمنهجية منظمة ويشارك معرفة جديدة.»',
      goldenRuleSub: 'الإضافة إلى معرفتك الشخصية هي تعلّم (Learning)، أما الإضافة إلى معرفة العالم فهي بحث علمي (Research).'
    },
    lenses: {
      badge: 'الوحدة 4 · تصنيف الدراسات',
      title: 'العدسات الثلاث وأغراض البحث والتطوير (OECD R&D)',
      subtitle: 'افحص أي ورقة علمية في علوم الحاسوب عبر ثلاث عدسات تحليلية (Ramesh, Glass & Vessey):',
      threeLenses: [
        {
          num: 'العدسة 1',
          name: 'المجال (Field — أين)',
          desc: 'موقع الموضوع ضمن شجرة التخصصات الحاسوبية.',
          example: 'الذكاء الاصطناعي ← معالجة اللغات الطبيعية (NLP) ← تمييز اللهجات العربية'
        },
        {
          num: 'العدسة 2',
          name: 'المنهجية (Method — كيف)',
          desc: 'الطريقة التي تجمع بها الأدلة وتجيب عن السؤال.',
          example: 'تجربة محكومة (Experiment)، استبيان (Survey)، دراسة حالة (Case Study)، برهان رياضي (Proof)'
        },
        {
          num: 'العدسة 3',
          name: 'الغرض (Purpose — لماذا)',
          desc: 'الهدف من إجراء الدراسة حسب تصنيف منظمة (OECD Frascati).',
          example: 'بحث أساسي (Basic)، بحث تطبيقي (Applied)، أو تطوير تجريبي (Experimental Development)'
        }
      ],
      purposesTitle: 'مُصنّف أغراض البحث والتطوير (OECD Frascati)',
      purposesSubtitle: 'اختر غرضاً بحثياً لاستكشاف هدفه ومثاله الحوسبي:',
      purposes: [
        {
          id: 'basic',
          name: 'البحث الأساسي (Basic Research)',
          aim: 'اكتساب معرفة نظرية جديدة دون وجود تطبيق تجاري مباشر في الحسبان.',
          example: 'إثبات حد أعلى (Upper Bound) رياضي جديد لزمن تنفيذ خوارزمية جدولة على الرسوم البيانية.',
          tag: 'النظريات والأسس'
        },
        {
          id: 'applied',
          name: 'البحث التطبيقي (Applied Research)',
          aim: 'اكتساب معرفة جديدة موجهة نحو حل مشكلة عملية محددة.',
          example: 'دراسة أي نوع من التدريب ضد التصيد الاحتيالي (Phishing) يقلل نقر موظفي البنوك على الروابط الضارة.',
          tag: 'حل المشكلات العملية'
        },
        {
          id: 'dev',
          name: 'التطوير التجريبي (Experimental Development)',
          aim: 'توظيف المعرفة البحثية لبناء وتقييم أنظمة أو منتجات جديدة ومُحسّنة.',
          example: 'بناء واختبار روبوت محادثة عربي بتقنية (RAG) لخدمات شؤون الطلاب وتقييم دقته.',
          tag: 'بناء الأنظمة + التقييم'
        }
      ]
    },
    replication: {
      badge: 'الوحدة 5 · الموثوقية العلمية',
      title: 'مسار تكرار الدراسة (Replication): قصة الاندماج البارد 1989',
      subtitle: 'نتيجة واحدة مثيرة لا تكفي أبداً! تتبّع الخط الزمني الممتد لـ 30 عاماً لترى كيف يحمي التكرار العلم من الأخطاء:',
      timeline: [
        {
          year: '1989',
          title: 'الادعاء العلمي المثير',
          actors: 'فليشمان وبونز (Fleischmann & Pons)',
          summary: 'أعلنا تحقيق اندماج نووي في درجة حرارة الغرفة (Cold Fusion) باستخدام خلية مختبرية بسيطة — مما وعد بطاقة نظيفة لا تنضب.',
          status: 'ادعاء غير مُتحقق منه',
          statusColor: 'amber',
          lesson: 'الادعاءات الاستثنائية تتطلب تحققاً مستقلاً قبل اعتمادها كمعرفة علمية.'
        },
        {
          year: '1989–1995',
          title: 'مختبرات العالم تحاول التكرار',
          actors: 'مختبرات الفيزياء والكيمياء عالمياً',
          summary: 'حاولت عشرات المختبرات تكرار التجربة وفق الخطوات المنشورة، لكن الغالبية العظمى فشلت في الحصول على نفس الحرارة أو النيوترونات.',
          status: 'فشل التكرار (Failed Replication)',
          statusColor: 'rose',
          lesson: 'عندما تعجز الفرق المستقلة عن تكرار النتيجة تحت نفس الظروف، يسقط الادعاء أمام الفحص العلمي.'
        },
        {
          year: '2019',
          title: 'إعادة اختبار دقيقة في مجلة Nature',
          actors: 'فريق Google وجامعات عالمية (Berlinguette et al.)',
          summary: 'أعاد فريق من Google وجامعات كبرى الاختبار بأحدث أجهزة القياس: لم يجدوا دليلاً على الاندماج البارد، لكنهم اكتشفوا خصائص فيزيائية جديدة للمعادن!',
          status: 'معرفة علمية بنّاءة',
          statusColor: 'emerald',
          lesson: 'فشل تكرار الدراسة يظل معرفة علمية قيّمة! فهو يوفّر جهد الباحثين ويكشف متغيرات خفية.'
        }
      ],
      repVsRepro: [
        {
          term: 'تكرار الدراسة (Replication)',
          desc: 'قيام باحثين مستقلين بإعادة دراستك (غالباً ببيانات أو بيئة جديدة) للتأكد من ثبات النتيجة.'
        },
        {
          term: 'قابلية إعادة الإنتاج (Reproducibility)',
          desc: 'مشاركة الكود البرمجي والبيانات والمنهجية بدقة ليحصل أي باحث آخر على نفس أرقامك تماماً.'
        }
      ],
      searchToolsTitle: 'أدوات تتبّع الأدبيات العلمية الحديثة',
      searchToolsNote: 'أدوات البحث تتغير (أدوات 2007 مثل Scirus اختفت)، لكن العادات البحثية تبقى: البحث بالعبارات الدقيقة، تتبع "Cited by"، وفحص المصدر الأصلي (DOI).',
      tools: ['Google Scholar', 'OpenAlex', 'Semantic Scholar', 'Scopus', 'Web of Science', 'DBLP', 'arXiv']
    },
    cases: {
      badge: 'الوحدة 6 · تحدي الحالات التفاعلي',
      title: 'المهمة 1: هل يُعدّ هذا بحثاً علمياً؟ (الحالات A–H)',
      subtitle: 'حلّل كل حالة من حالات المحاضرة الثماني، وحدد هل هي: بحث علمي، جزئياً، أم ليست بحثاً — واكسب +25 نقطة لكل حالة!',
      options: [
        { id: 'research', label: 'بحث علمي (Research)' },
        { id: 'partly', label: 'جزئياً (Partly)' },
        { id: 'not', label: 'ليس بحثاً (Not Research)' }
      ],
      items: [
        {
          id: 'A',
          text: 'طالب يقرأ 15 مقالاً حول الحوسبة السحابية (Cloud Computing) ويكتب ملخصاً لتقديمه في المحاضرة.',
          answer: 'not',
          purpose: 'تعلّم شخصي (Personal Study)',
          missing: 'الأصالة والإسهام المعرفي',
          explanation: 'قراءة وتلخيص أبحاث سابقة يبني معرفتك الشخصية، لكنه لا يضيف معرفة جديدة للعالم.'
        },
        {
          id: 'B',
          text: 'فريق يبني متجراً إلكترونياً لمحل في أم درمان ويسلّمه للعميل دون إجراء أي اختبار أو تقييم علمي.',
          answer: 'not',
          purpose: 'تطوير برمجي روتيني',
          missing: 'التقييم المنهجي والإسهام المعرفي',
          explanation: 'تذكّر القاعدة الذهبية: بناء البرمجيات وحده عمل هندسي وليس بحثاً علمياً ما لم يجب عن سؤال بحثي بتقييم منهجي.'
        },
        {
          id: 'C',
          text: 'باحثة تقارن 3 نماذج لتحويل الصوت إلى نص على 500 جملة باللهجة السودانية، وتشارك النتائج والبيانات (بموافقة) والكود.',
          answer: 'research',
          purpose: 'بحث تطبيقي (Applied Research)',
          missing: 'لا يوجد — الأركان الثلاثة مكتملة!',
          explanation: 'مقارنة منهجية + أصالة واضحة (تقييم اللهجة السودانية) + إسهام مفتوح بمشاركة البيانات والكود.'
        },
        {
          id: 'D',
          text: 'فريق يثبت رياضياً حداً أعلى (Upper Bound) جديداً لزمن تنفيذ خوارزمية على الرسوم البيانية (Graph Algorithm).',
          answer: 'research',
          purpose: 'بحث أساسي (Basic Research)',
          missing: 'لا يوجد — برهان رياضي رصين',
          explanation: 'البحث العلمي لا يشترط جمع بيانات تجريبية! البرهان الرياضي منهجية صارمة تنتج معرفة نظرية أصيلة.'
        },
        {
          id: 'E',
          text: 'فريق أمن المعلومات في بنك سعودي يرسل رسائل تصيد وهمية (Phishing) لتدريب الموظفين، وتبقى النتائج سرية داخل البنك.',
          answer: 'partly',
          purpose: 'تدريب داخلي (دراسة تطبيقية غير منشورة)',
          missing: 'الإسهام المعرفي (عدم مشاركة النتائج)',
          explanation: 'التجربة منظمة ومنهجية، لكن إبقاء النتائج سرية داخل البنك يحرم المجتمع العلمي من الاستفادة منها.'
        },
        {
          id: 'F',
          text: 'طالب يطلب من روبوت دردشة كتابة مراجعة أدبيات (Literature Review) حول البلوك تشين، ويسلّمها بمراجع الروبوت دون تدقيق.',
          answer: 'not',
          purpose: 'مخالفة أكاديمية / مخرجات غير موثوقة',
          missing: 'المنهجية والأصالة والتحقق العلمي',
          explanation: 'روبوتات الدردشة تختلق مراجع وهمية وتفتقر لبروتوكول البحث المنهجي، وتسليمها دون فحص يناقض الأمانة العلمية.'
        },
        {
          id: 'G',
          text: 'فريق يصمم روبوت (RAG Chatbot) لخدمات الطلاب، ثم يختبره مع 40 طالباً لقياس الدقة ورضا المستخدمين.',
          answer: 'research',
          purpose: 'تطوير تجريبي (Experimental Development)',
          missing: 'لا يوجد (بشرط مشاركة المنهجية والنتائج)',
          explanation: 'على عكس الحالة B، جمع الفريق بين بناء النظام وتقييمه المنهجي لقياس الدقة والرضا وإنتاج معرفة قابلة للنقل.'
        },
        {
          id: 'H',
          text: 'مختبر يعيد تطبيق نتيجة منشورة في تعلم الآلة (ML) باستخدام كود المؤلفين، فيحصل على دقة أقل، وينشر تفسير السبب.',
          answer: 'research',
          purpose: 'بحث تطبيقي / تكرار دراسة (Replication)',
          missing: 'لا يوجد — تكرار علمي قيّم!',
          explanation: 'تشخيص سبب انخفاض دقة نموذج منشور ونشر الأسباب الجذرية يُعدّ إسهاماً علمياً عالي القيمة.'
        }
      ]
    },
    capstone: {
      badge: 'الوحدة 7 · منصة انطلاق مشروعك',
      title: 'قواعد الذكاء الاصطناعي ولوحة إسهام الفريق (10 مربعات)',
      subtitle: 'استخدم الذكاء الاصطناعي كمساعد (Assistant) لا كمؤلف (Author)، وصمّم المسودة الأولى لفكرة فريقك البحثية:',
      aiTitle: 'حدود استخدام الذكاء الاصطناعي (معايير ACM و IEEE و COPE)',
      aiAllowedTitle: 'مسموح به (مع الإفصاح في النموذج)',
      aiAllowed: [
        'شرح المفاهيم الصعبة أو الأوراق العلمية لمساعدتك على الفهم.',
        'اقتراح كلمات مفتاحية (Keywords) ومرادفات للبحث.',
        'تصحيح القواعد اللغوية وتحسين صياغة نصوص كتبتها أنت بنفسك.'
      ],
      aiForbiddenTitle: 'ممنوع تماماً',
      aiForbidden: [
        'كتابة مراجعة الأدبيات أو توليد مراجع علمية وهمية.',
        'اختلاق أو تعديل بيانات التجارب والنتائج.',
        'إدراج أداة ذكاء اصطناعي كمؤلف مشارك (Author) في البحث.'
      ],
      canvasTitle: 'المهمة 2 التفاعلية: لوحة إسهام الفريق (Team Contribution Canvas)',
      canvasSubtitle: 'املأ مربعات فكرة فريقك البحثية؛ ستظل مدخلاتك محفوظة حتى عند التبديل بين العربية والإنجليزية!',
      copyBtn: 'نسخ ملخص اللوحة',
      copiedBtn: 'تم النسخ للحافظة!',
      canvasFields: [
        { key: 'team', label: '1. اسم الفريق وأعضاؤه', placeholder: 'مثال: فريق النيل لمعالجة اللغات — سارة، أحمد، طارق' },
        { key: 'area', label: '2. المجال الحوسبي العام', placeholder: 'مثال: معالجة اللغات الطبيعية (NLP) / الأمن السيبراني' },
        { key: 'problem', label: '3. المشكلة في جملة واحدة', placeholder: 'مثال: يواجه الطلاب صعوبة في الوصول السريع لإجابات دقيقة حول لوائح التسجيل.' },
        { key: 'who', label: '4. من يعاني من هذه المشكلة؟', placeholder: 'مثال: طلاب البكالوريوس والمرشدون الأكاديميون' },
        { key: 'dikw', label: '5. البيانات ← المعلومات ← المعرفة', placeholder: 'مثال: 3,000 استفسار ← أكثر 10 أسئلة شيوعاً ← نظام استرجاع آلي موثوق' },
        { key: 'purpose', label: '6. الغرض (أساسي / تطبيقي / تطوير)', placeholder: 'مثال: تطوير تجريبي (Experimental Development)' },
        { key: 'originality', label: '7. مصدر الأصالة (Cryer)', placeholder: 'مثال: أدوات في سياق جديد (تطبيق RAG على اللوائح الأكاديمية العربية)' },
        { key: 'contribution', label: '8. مسودة بيان الإسهام المعرفي', placeholder: 'مثال: مساعد ذكي ثنائي اللغة مُقيّم يقلل زمن الإجابة بنسبة 60%.' },
        { key: 'replicate', label: '9. ما يحتاجه الآخرون لتكرار الدراسة', placeholder: 'مثال: مجموعة أسئلة اختبارية مجهولة الهوية، قوالب الأوامر، ومعايير التقييم' },
        { key: 'aiSigned', label: '10. قراءة والموافقة على قواعد AI (الأحرف الأولى)', placeholder: 'مثال: س.م، أ.ك، ط.ع — موافقون' }
      ],
      exitTitle: 'تذكرة الخروج ومتطلبات ما قبل المحاضرة الثانية',
      exitItems: [
        'قراءة الفصل الثاني من مرجع Oates et al. [2] وكتابة 5 أسطر (فكرة جديدة + سؤال).',
        'إعداد ميثاق الفريق (Team Charter): توزيع الأدوار، موعد الاجتماع الأسبوعي، وآلية حل الخلافات.',
        'توقيع اتفاقية استخدام الذكاء الاصطناعي (AI-Use Agreement) من جميع أعضاء الفريق.',
        'اقتراح 3 مواضيع بحثية مرشحة مع مسودة بيان إسهام لكل موضوع.'
      ]
    }
  }
};

// ============================================================================
// CUSTOM SVG ILLUSTRATIONS (VIBRANT, REALISTIC EDTECH METAPHORS)
// ============================================================================

const ResearchFormulaIllustration = ({ systematic, originality, contribution, lang }) => {
  const allOn = systematic && originality && contribution;
  return (
    <svg viewBox="0 0 680 190" className="w-full h-auto max-h-48 select-none">
      <defs>
        <linearGradient id="gradIndigo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#4338CA" />
        </linearGradient>
        <linearGradient id="gradAmber" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id="gradEmerald" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <filter id="softShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Connecting Beam */}
      <rect
        x="75"
        y="86"
        width="530"
        height="18"
        rx="9"
        fill={allOn ? '#10B981' : '#E2E8F0'}
        opacity={allOn ? '0.35' : '0.7'}
      />

      {/* Node 1: Systematic */}
      <g transform="translate(30, 32)" filter="url(#softShadow)">
        <rect
          width="150"
          height="126"
          rx="20"
          fill={systematic ? 'url(#gradIndigo)' : '#F1F5F9'}
          stroke={systematic ? '#312E81' : '#CBD5E1'}
          strokeWidth="2.5"
        />
        {/* Blueprint / Checklist Gear Icon */}
        <circle cx="75" cy="48" r="22" fill="rgba(255,255,255,0.2)" />
        <path
          d="M65 48 L72 55 L86 41"
          stroke={systematic ? '#FFFFFF' : '#94A3B8'}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <text
          x="75"
          y="92"
          textAnchor="middle"
          fill={systematic ? '#FFFFFF' : '#64748B'}
          fontSize="13"
          fontWeight="700"
        >
          {lang === 'ar' ? 'عملية منهجية' : 'Systematic'}
        </text>
        <text
          x="75"
          y="110"
          textAnchor="middle"
          fill={systematic ? '#E0E7FF' : '#94A3B8'}
          fontSize="11"
        >
          {systematic ? 'ON ✓' : 'OFF ✕'}
        </text>
      </g>

      {/* Plus Sign 1 */}
      <text x="198" y="103" textAnchor="middle" fill="#64748B" fontSize="26" fontWeight="800">
        +
      </text>

      {/* Node 2: Originality */}
      <g transform="translate(216, 32)" filter="url(#softShadow)">
        <rect
          width="150"
          height="126"
          rx="20"
          fill={originality ? 'url(#gradAmber)' : '#F1F5F9'}
          stroke={originality ? '#92400E' : '#CBD5E1'}
          strokeWidth="2.5"
        />
        {/* Spark / Lightbulb Icon */}
        <circle cx="75" cy="48" r="22" fill="rgba(255,255,255,0.25)" />
        <path
          d="M75 33 L78 44 L89 47 L78 50 L75 61 L72 50 L61 47 L72 44 Z"
          fill={originality ? '#FFFFFF' : '#94A3B8'}
        />
        <text
          x="75"
          y="92"
          textAnchor="middle"
          fill={originality ? '#FFFFFF' : '#64748B'}
          fontSize="13"
          fontWeight="700"
        >
          {lang === 'ar' ? 'الأصالة' : 'Originality'}
        </text>
        <text
          x="75"
          y="110"
          textAnchor="middle"
          fill={originality ? '#FEF3C7' : '#94A3B8'}
          fontSize="11"
        >
          {originality ? 'ON ✓' : 'OFF ✕'}
        </text>
      </g>

      {/* Plus Sign 2 */}
      <text x="384" y="103" textAnchor="middle" fill="#64748B" fontSize="26" fontWeight="800">
        +
      </text>

      {/* Node 3: Contribution */}
      <g transform="translate(402, 32)" filter="url(#softShadow)">
        <rect
          width="150"
          height="126"
          rx="20"
          fill={contribution ? 'url(#gradEmerald)' : '#F1F5F9'}
          stroke={contribution ? '#065F46' : '#CBD5E1'}
          strokeWidth="2.5"
        />
        {/* Globe / Share Knowledge Icon */}
        <circle cx="75" cy="48" r="22" fill="rgba(255,255,255,0.22)" />
        <circle
          cx="75"
          cy="48"
          r="12"
          stroke={contribution ? '#FFFFFF' : '#94A3B8'}
          strokeWidth="2.5"
          fill="none"
        />
        <path
          d="M63 48 H87 M75 36 V60"
          stroke={contribution ? '#FFFFFF' : '#94A3B8'}
          strokeWidth="2"
        />
        <text
          x="75"
          y="92"
          textAnchor="middle"
          fill={contribution ? '#FFFFFF' : '#64748B'}
          fontSize="13"
          fontWeight="700"
        >
          {lang === 'ar' ? 'الإسهام المعرفي' : 'Contribution'}
        </text>
        <text
          x="75"
          y="110"
          textAnchor="middle"
          fill={contribution ? '#D1FAE5' : '#94A3B8'}
          fontSize="11"
        >
          {contribution ? 'ON ✓' : 'OFF ✕'}
        </text>
      </g>

      {/* Equals Sign & Result Badge */}
      <text x="572" y="103" textAnchor="middle" fill="#475569" fontSize="26" fontWeight="800">
        =
      </text>
      <g transform="translate(590, 48)" filter="url(#softShadow)">
        <circle
          cx="36"
          cy="47"
          r="36"
          fill={allOn ? '#10B981' : '#F43F5E'}
        />
        <text x="36" y="43" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800">
          {allOn ? '🎓' : '⚠️'}
        </text>
        <text x="36" y="62" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
          {allOn ? (lang === 'ar' ? 'بحث!' : 'VALID') : (lang === 'ar' ? 'ناقص' : 'GAP')}
        </text>
      </g>
    </svg>
  );
};

const DikwPyramidIllustration = ({ activeStage, onSelectStage, lang }) => {
  const levels = [
    { idx: 3, labelEn: 'WISDOM', labelAr: 'الحكمة (Wisdom)', y: 16, width: 150, fill: '#F59E0B' },
    { idx: 2, labelEn: 'KNOWLEDGE', labelAr: 'المعرفة (Knowledge)', y: 66, width: 230, fill: '#10B981' },
    { idx: 1, labelEn: 'INFORMATION', labelAr: 'المعلومات (Information)', y: 116, width: 310, fill: '#0EA5E9' },
    { idx: 0, labelEn: 'DATA (50k Logs)', labelAr: 'البيانات (Data)', y: 166, width: 390, fill: '#4F46E5' }
  ];

  return (
    <svg viewBox="0 0 460 225" className="w-full h-auto max-h-56 select-none">
      {levels.map((lvl) => {
        const isSelected = activeStage === lvl.idx;
        const isUnlocked = activeStage >= lvl.idx;
        const x = (460 - lvl.width) / 2;
        return (
          <g
            key={lvl.idx}
            onClick={() => onSelectStage(lvl.idx)}
            className="cursor-pointer transition-all duration-300"
          >
            <rect
              x={x}
              y={lvl.y}
              width={lvl.width}
              height="42"
              rx="12"
              fill={isUnlocked ? lvl.fill : '#E2E8F0'}
              stroke={isSelected ? '#1E1B4B' : 'transparent'}
              strokeWidth={isSelected ? '3' : '0'}
              opacity={isUnlocked ? 1 : 0.65}
            />
            <text
              x="230"
              y={lvl.y + 26}
              textAnchor="middle"
              fill={isUnlocked ? '#FFFFFF' : '#64748B'}
              fontSize="13"
              fontWeight="800"
            >
              {lang === 'ar' ? lvl.labelAr : lvl.labelEn}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

const ColdFusionLabIllustration = ({ stepIndex, lang }) => {
  const colors = ['#F59E0B', '#F43F5E', '#10B981'];
  const activeColor = colors[stepIndex] || '#4F46E5';

  return (
    <svg viewBox="0 0 540 160" className="w-full h-auto max-h-40 select-none">
      {/* Timeline Track */}
      <line x1="80" y1="80" x2="460" y2="80" stroke="#CBD5E1" strokeWidth="6" strokeLinecap="round" />
      <line
        x1="80"
        y1="80"
        x2={80 + stepIndex * 190}
        y2="80"
        stroke={activeColor}
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Station 1: 1989 */}
      <g transform="translate(80, 80)">
        <circle r="28" fill={stepIndex >= 0 ? '#F59E0B' : '#E2E8F0'} stroke="#FFFFFF" strokeWidth="4" />
        <text y="5" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">
          1989
        </text>
        <text y="48" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">
          {lang === 'ar' ? 'الادعاء الأول' : '1989 Claim'}
        </text>
      </g>

      {/* Station 2: 1990s Retests */}
      <g transform="translate(270, 80)">
        <circle r="28" fill={stepIndex >= 1 ? '#F43F5E' : '#E2E8F0'} stroke="#FFFFFF" strokeWidth="4" />
        <text y="5" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">
          1990s
        </text>
        <text y="48" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">
          {lang === 'ar' ? 'فشل التكرار' : 'Checks Fail'}
        </text>
      </g>

      {/* Station 3: 2019 Nature */}
      <g transform="translate(460, 80)">
        <circle r="28" fill={stepIndex >= 2 ? '#10B981' : '#E2E8F0'} stroke="#FFFFFF" strokeWidth="4" />
        <text y="5" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">
          2019
        </text>
        <text y="48" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">
          {lang === 'ar' ? 'إعادة فحص Nature' : 'Nature Retest'}
        </text>
      </g>
    </svg>
  );
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Language state decoupled from ALL learning progress states
  const [lang, setLang] = useState('ar');

  // Persistent Learning & Interactive Simulation States
  const [activeNav, setActiveNav] = useState('hook');
  const [hookVote, setHookVote] = useState(null);
  const [checkedOutcomes, setCheckedOutcomes] = useState([0]);

  // Module 1: Research Equation Switches & OECD Criteria
  const [pillarsState, setPillarsState] = useState({
    systematic: true,
    originality: true,
    contribution: true
  });
  const [selectedOecd, setSelectedOecd] = useState('novel');

  // Module 2: DIKW Stage & Peer Instruction Answers
  const [dikwStage, setDikwStage] = useState(0);
  const [quickCheckAnswers, setQuickCheckAnswers] = useState({});

  // Module 3: Originality Path
  const [selectedOriginPath, setSelectedOriginPath] = useState('unknown');

  // Module 4: R&D Purpose
  const [selectedPurpose, setSelectedPurpose] = useState('applied');

  // Module 5: Replication Timeline Step
  const [replicationStep, setReplicationStep] = useState(0);

  // Module 6: 8 Cases Challenge
  const [caseAnswers, setCaseAnswers] = useState({});
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);

  // Module 7: 10-Box Team Contribution Canvas & Exit Checklist
  const [canvasData, setCanvasData] = useState({
    team: '',
    area: '',
    problem: '',
    who: '',
    dikw: '',
    purpose: '',
    originality: '',
    contribution: '',
    replicate: '',
    aiSigned: ''
  });
  const [copiedCanvas, setCopiedCanvas] = useState(false);
  const [exitChecklist, setExitChecklist] = useState({});

  const t = CONTENT[lang];
  const isRTL = lang === 'ar';

  // Dynamically inject Google Fonts for Arabic (Cairo) & English (Plus Jakarta Sans)
  useEffect(() => {
    const linkId = 'bilingual-edtech-fonts';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  // Calculate Total XP & Progress Percentage across all activities
  const { xp, progressPct } = useMemo(() => {
    let points = 0;
    if (hookVote) points += 30;
    points += checkedOutcomes.length * 10;
    if (dikwStage === 3) points += 40;
    Object.entries(quickCheckAnswers).forEach(([id, ans]) => {
      const item = CONTENT.en.dikw.quickCheckItems.find((q) => q.id === id);
      if (item && item.correct === ans) points += 20;
    });
    Object.entries(caseAnswers).forEach(([id, ans]) => {
      const item = CONTENT.en.cases.items.find((c) => c.id === id);
      if (item && item.answer === ans) points += 25;
    });
    const filledBoxes = Object.values(canvasData).filter((v) => v.trim().length > 0).length;
    points += filledBoxes * 10;

    const maxPoints = 30 + 50 + 40 + 60 + 200 + 100; // 480 XP
    const pct = Math.min(100, Math.round((points / maxPoints) * 100));
    return { xp: points, progressPct: pct };
  }, [hookVote, checkedOutcomes, dikwStage, quickCheckAnswers, caseAnswers, canvasData]);

  // Smooth scroll to section while tracking active pill
  const scrollToSection = (id) => {
    setActiveNav(id);
    const el = document.getElementById(`section-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Toggle outcome checkbox
  const toggleOutcome = (idx) => {
    setCheckedOutcomes((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  // Research Equation Outcome Resolver
  const equationKey = `${pillarsState.systematic ? 1 : 0}${pillarsState.originality ? 1 : 0}${
    pillarsState.contribution ? 1 : 0
  }`;
  const equationResult = t.pillars.outcomesMap[equationKey] || t.pillars.outcomesMap.other;

  // Copy 10-box canvas summary
  const handleCopyCanvas = () => {
    const lines = t.capstone.canvasFields.map(
      (f) => `${f.label}: ${canvasData[f.key] || '—'}`
    );
    const fullText = `${t.capstone.canvasTitle}\n==============================\n${lines.join('\n')}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(fullText).catch(() => {});
    }
    setCopiedCanvas(true);
    setTimeout(() => setCopiedCanvas(false), 2500);
  };

  return (
    <div
      dir={t.dir}
      style={{
        fontFamily: isRTL
          ? "'Cairo', 'Plus Jakarta Sans', sans-serif"
          : "'Plus Jakarta Sans', 'Cairo', sans-serif"
      }}
      className="min-h-screen bg-[#FFFDF9] text-slate-800 selection:bg-indigo-100 selection:text-indigo-900 pb-20"
    >
      {/* ====================================================================
          STICKY TOP NAVIGATION BAR WITH BILINGUAL SWITCHER & LIVE XP BAR
      ==================================================================== */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-amber-200/70 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Brand & Course Title */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-600 to-sky-500 text-white flex items-center justify-center shadow-md shadow-indigo-200 shrink-0">
                <Microscope className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-extrabold tracking-wider uppercase text-indigo-600">
                  {t.courseBadge}
                </div>
                <h1 className="text-base sm:text-lg font-extrabold text-slate-900 leading-tight">
                  {t.courseTitle}
                </h1>
              </div>
            </div>

            {/* Live XP + Progress & Prominent Language Toggle */}
            <div className="flex items-center gap-2 sm:gap-4">
              {/* XP Pill */}
              <div className="hidden sm:flex items-center gap-2 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full">
                <Award className="w-4 h-4 text-amber-500" />
                <span className="text-xs font-extrabold text-amber-900">
                  {xp} {t.xpLabel}
                </span>
                <div className="w-16 h-2 bg-amber-200/70 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-500"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <span className="text-[11px] font-bold text-amber-700">{progressPct}%</span>
              </div>

              {/* Seamless Bilingual Toggle Button */}
              <button
                onClick={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
                aria-label="Switch Language"
                className="flex items-center gap-2 px-4 py-2 rounded-full font-extrabold text-sm bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white shadow-md shadow-indigo-200 active:scale-95 transition-all cursor-pointer"
              >
                <Globe className="w-4 h-4" />
                <span>{t.switchLabel}</span>
              </button>
            </div>
          </div>

          {/* Horizontal Quick-Jump Navigation Pills */}
          <nav className="flex items-center gap-1.5 overflow-x-auto pt-2.5 pb-1 no-scrollbar">
            {t.navItems.map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-100/80 text-slate-600 hover:bg-indigo-50 hover:text-indigo-700'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* ====================================================================
          MAIN CONTENT CONTAINER
      ==================================================================== */}
      <main className="max-w-5xl mx-auto px-4 pt-6 space-y-12">
        {/* ------------------------------------------------------------------
            HERO BANNER & HOOK QUESTION ARENA
        ------------------------------------------------------------------ */}
        <section
          id="section-hook"
          className="scroll-mt-28 bg-white rounded-3xl border-2 border-indigo-100 shadow-lg shadow-indigo-100/40 overflow-hidden"
        >
          {/* Top Colorful Banner */}
          <div className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-sky-500 p-6 sm:p-8 text-white">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold">
                <GraduationCap className="w-4 h-4" />
                {t.college}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-indigo-100">
                {t.instructor}
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight mb-2">
              {t.courseTitle}
            </h2>
            <p className="text-indigo-100 text-sm sm:text-base font-medium max-w-2xl">
              {t.courseSubtitle}
            </p>
          </div>

          {/* Interactive Hook Question Poll */}
          <div className="p-6 sm:p-8 space-y-6">
            <div className="bg-amber-50/90 border-2 border-amber-200 rounded-2xl p-5 sm:p-6">
              <div className="inline-flex items-center gap-1.5 text-amber-800 bg-amber-200/70 px-3 py-1 rounded-full text-xs font-extrabold mb-3">
                <Bot className="w-4 h-4" />
                {t.hero.hookBadge}
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-2">
                “{t.hero.hookQuestion}”
              </h3>
              <p className="text-sm text-slate-600 mb-4">{t.hero.hookPrompt}</p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {t.hero.votes.map((v) => {
                  const selected = hookVote === v.id;
                  return (
                    <button
                      key={v.id}
                      onClick={() => setHookVote(v.id)}
                      className={`p-4 rounded-2xl border-2 text-start transition-all cursor-pointer flex items-center gap-3 ${
                        selected
                          ? 'border-indigo-600 bg-indigo-50 shadow-md scale-[1.01]'
                          : 'border-amber-200 bg-white hover:border-amber-400'
                      }`}
                    >
                      <span className="text-2xl">{v.emoji}</span>
                      <span className="font-extrabold text-sm text-slate-800">{v.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Instant Hook Feedback Box */}
              {hookVote && (
                <div className="mt-4 p-4 rounded-2xl bg-white border-2 border-indigo-200 shadow-sm animate-fadeIn">
                  {(() => {
                    const chosen = t.hero.votes.find((v) => v.id === hookVote);
                    return (
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                          <Sparkles className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-extrabold text-indigo-900 text-sm sm:text-base">
                            {chosen.feedbackTitle}
                          </div>
                          <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                            {chosen.feedbackBody}
                          </p>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>

            {/* 5 Learning Outcomes Interactive Checklist */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-extrabold text-slate-900 text-base sm:text-lg flex items-center gap-2">
                  <Target className="w-5 h-5 text-emerald-600" />
                  {t.hero.outcomesTitle}
                </h4>
                <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  {checkedOutcomes.length} / 5
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mb-3">{t.hero.outcomesSubtitle}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {t.hero.outcomes.map((outcome, idx) => {
                  const done = checkedOutcomes.includes(idx);
                  return (
                    <button
                      key={idx}
                      onClick={() => toggleOutcome(idx)}
                      className={`p-3.5 rounded-2xl border text-start flex items-start gap-3 transition-all cursor-pointer ${
                        done
                          ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                          : 'bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-white'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-5 h-5 shrink-0 mt-0.5 ${
                          done ? 'text-emerald-600' : 'text-slate-300'
                        }`}
                      />
                      <span className="text-xs sm:text-sm font-semibold leading-snug">
                        {outcome}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            MODULE 1: THE 3 PILLARS OF RESEARCH & OECD FRASCATI CRITERIA
        ------------------------------------------------------------------ */}
        <section
          id="section-pillars"
          className="scroll-mt-28 bg-white rounded-3xl border-2 border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6"
        >
          <div>
            <span className="inline-block text-xs font-extrabold text-indigo-700 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full mb-2">
              {t.pillars.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">{t.pillars.title}</h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1">{t.pillars.subtitle}</p>
          </div>

          {/* Interactive SVG Formula Diagram */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4">
            <div className="text-center text-xs font-bold text-slate-500 mb-2">
              {t.pillars.equationHint}
            </div>
            <ResearchFormulaIllustration
              systematic={pillarsState.systematic}
              originality={pillarsState.originality}
              contribution={pillarsState.contribution}
              lang={lang}
            />

            {/* 3 Interactive Toggle Switches */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
              {t.pillars.ingredients.map((ing) => {
                const isOn = pillarsState[ing.id];
                return (
                  <button
                    key={ing.id}
                    onClick={() =>
                      setPillarsState((prev) => ({ ...prev, [ing.id]: !prev[ing.id] }))
                    }
                    className={`p-4 rounded-2xl border-2 text-start transition-all cursor-pointer ${
                      isOn
                        ? 'bg-white border-indigo-500 shadow-sm'
                        : 'bg-slate-100/70 border-slate-200 opacity-75'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-extrabold text-sm text-slate-900">{ing.title}</span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                          isOn
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-700'
                        }`}
                      >
                        {isOn ? 'ON' : 'OFF'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{ing.shortDesc}</p>
                  </button>
                );
              })}
            </div>

            {/* Dynamic Simulation Diagnosis Banner */}
            <div
              className={`mt-4 p-4 sm:p-5 rounded-2xl border-2 transition-all ${
                equationKey === '111'
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : 'bg-rose-50 border-rose-200 text-rose-950'
              }`}
            >
              <div className="text-xs font-black uppercase tracking-wider mb-1 opacity-80">
                {equationResult.status}
              </div>
              <div className="text-base sm:text-lg font-extrabold mb-1">
                {equationResult.title}
              </div>
              <p className="text-xs sm:text-sm leading-relaxed">{equationResult.desc}</p>
            </div>
          </div>

          {/* Study vs Research Micro-Cards */}
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 mb-3">
              {t.pillars.compareTitle}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Study Card */}
              <div className="rounded-2xl border-2 border-amber-200 bg-amber-50/50 p-5">
                <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-amber-200 text-amber-900">
                  {t.pillars.studyCard.tag}
                </span>
                <h4 className="font-extrabold text-slate-900 text-base mt-3 mb-2">
                  {t.pillars.studyCard.title}
                </h4>
                <ul className="space-y-1.5">
                  {t.pillars.studyCard.points.map((pt, i) => (
                    <li key={i} className="text-xs sm:text-sm text-slate-700 flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Research Card */}
              <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/50 p-5">
                <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-emerald-200 text-emerald-900">
                  {t.pillars.researchCard.tag}
                </span>
                <h4 className="font-extrabold text-slate-900 text-base mt-3 mb-2">
                  {t.pillars.researchCard.title}
                </h4>
                <ul className="space-y-1.5">
                  {t.pillars.researchCard.points.map((pt, i) => (
                    <li key={i} className="text-xs sm:text-sm text-slate-700 flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* OECD 5 Criteria Explorer */}
          <div className="pt-2">
            <h3 className="text-lg font-extrabold text-slate-900">{t.pillars.oecdTitle}</h3>
            <p className="text-xs sm:text-sm text-slate-500 mb-3">{t.pillars.oecdSubtitle}</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {t.pillars.oecdCriteria.map((c) => {
                const active = selectedOecd === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => setSelectedOecd(c.id)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold border-2 transition-all cursor-pointer ${
                      active
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'
                    }`}
                  >
                    {c.name}
                  </button>
                );
              })}
            </div>
            {(() => {
              const activeCrit =
                t.pillars.oecdCriteria.find((c) => c.id === selectedOecd) ||
                t.pillars.oecdCriteria[0];
              return (
                <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200">
                  <div className="text-xs font-extrabold text-indigo-700 uppercase">
                    {activeCrit.tagline}
                  </div>
                  <p className="text-sm text-slate-800 font-medium mt-1">{activeCrit.detail}</p>
                </div>
              );
            })()}
          </div>
        </section>

        {/* ------------------------------------------------------------------
            MODULE 2: DIKW DATA-TO-WISDOM REFINERY SIMULATOR
        ------------------------------------------------------------------ */}
        <section
          id="section-dikw"
          className="scroll-mt-28 bg-white rounded-3xl border-2 border-sky-200/80 p-6 sm:p-8 shadow-sm space-y-6"
        >
          <div>
            <span className="inline-block text-xs font-extrabold text-sky-700 bg-sky-50 border border-sky-200 px-3 py-1 rounded-full mb-2">
              {t.dikw.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">{t.dikw.title}</h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1">{t.dikw.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-slate-50 p-5 rounded-2xl border border-slate-200">
            {/* Interactive Pyramid Graphic */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="text-xs font-bold text-slate-500 text-center mb-2">
                {t.dikw.pipelineLabel}
              </div>
              <DikwPyramidIllustration
                activeStage={dikwStage}
                onSelectStage={setDikwStage}
                lang={lang}
              />
              <div className="flex items-center gap-2 mt-3">
                <button
                  onClick={() => setDikwStage((prev) => Math.min(3, prev + 1))}
                  disabled={dikwStage === 3}
                  className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-40 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer transition-all"
                >
                  <Zap className="w-4 h-4" />
                  {t.dikw.nextBtn}
                </button>
                <button
                  onClick={() => setDikwStage(0)}
                  className="px-3 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  {t.dikw.resetBtn}
                </button>
              </div>
            </div>

            {/* Simulated Server Log & Insight Inspector */}
            <div className="lg:col-span-7">
              {(() => {
                const st = t.dikw.stages[dikwStage];
                return (
                  <div className="bg-white rounded-2xl border-2 border-sky-200 p-5 shadow-sm space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-sky-100 text-sky-900">
                        {st.level}
                      </span>
                      <span className="text-xs font-bold text-slate-500">{st.transformLabel}</span>
                    </div>
                    <h3 className="text-xl font-black text-slate-900">{st.name}</h3>
                    <p className="text-sm sm:text-base font-bold text-indigo-900 bg-indigo-50/70 p-3 rounded-xl border border-indigo-100">
                      {st.example}
                    </p>

                    {/* Realistic Terminal Log Preview */}
                    <div
                      dir="ltr"
                      className="bg-slate-900 text-emerald-400 font-mono text-xs p-3.5 rounded-xl space-y-1 overflow-x-auto"
                    >
                      <div className="text-slate-400 text-[10px] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                        <Terminal className="w-3.5 h-3.5" />
                        university-auth-server.log
                      </div>
                      {st.visualCode.map((line, i) => (
                        <div key={i}>{line}</div>
                      ))}
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {st.explanation}
                    </p>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* Peer Instruction Mini-Game */}
          <div className="bg-amber-50/70 border-2 border-amber-200 rounded-2xl p-5">
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
              {t.dikw.quickCheckTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mb-4">{t.dikw.quickCheckSubtitle}</p>

            <div className="space-y-3">
              {t.dikw.quickCheckItems.map((item, idx) => {
                const userAns = quickCheckAnswers[item.id];
                const isCorrect = userAns === item.correct;
                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl border border-amber-200 p-4 space-y-2.5"
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-amber-500 text-white text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-sm font-bold text-slate-800">{item.sentence}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {t.dikw.quickCheckOptions.map((opt) => {
                        const chosen = userAns === opt;
                        return (
                          <button
                            key={opt}
                            onClick={() =>
                              setQuickCheckAnswers((prev) => ({ ...prev, [item.id]: opt }))
                            }
                            className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                              chosen
                                ? opt === item.correct
                                  ? 'bg-emerald-600 text-white border-emerald-600'
                                  : 'bg-rose-600 text-white border-rose-600'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-amber-100/60'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {userAns && (
                      <div
                        className={`text-xs p-2.5 rounded-xl font-semibold ${
                          isCorrect
                            ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                            : 'bg-rose-50 text-rose-900 border border-rose-200'
                        }`}
                      >
                        {isCorrect ? '✓ ' : '✕ '}
                        {item.why}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            MODULE 3: ORIGINALITY COMPASS & CONTRIBUTION BLUEPRINT
        ------------------------------------------------------------------ */}
        <section
          id="section-originality"
          className="scroll-mt-28 bg-white rounded-3xl border-2 border-amber-200/80 p-6 sm:p-8 shadow-sm space-y-6"
        >
          <div>
            <span className="inline-block text-xs font-extrabold text-amber-800 bg-amber-100 border border-amber-200 px-3 py-1 rounded-full mb-2">
              {t.originality.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              {t.originality.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1">{t.originality.subtitle}</p>
          </div>

          {/* 4 Sources of Originality Interactive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {t.originality.paths.map((p) => {
              const active = selectedOriginPath === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setSelectedOriginPath(p.id)}
                  className={`p-5 rounded-2xl border-2 text-start transition-all cursor-pointer ${
                    active
                      ? 'bg-amber-50/80 border-amber-500 shadow-md'
                      : 'bg-slate-50/70 border-slate-200 hover:bg-white'
                  }`}
                >
                  <span className="text-[10px] font-extrabold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-amber-200/80 text-amber-950">
                    {p.badge}
                  </span>
                  <h3 className="text-base font-extrabold text-slate-900 mt-2 mb-1.5">{p.title}</h3>
                  <p className="text-xs sm:text-sm font-bold text-indigo-900 mb-2">
                    “{p.question}”
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">{p.whyOriginal}</p>
                </button>
              );
            })}
          </div>

          {/* 3-Question Contribution Validator */}
          <div className="bg-emerald-50/60 border-2 border-emerald-200 rounded-2xl p-5 space-y-4">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                {t.originality.contribTitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">{t.originality.contribSubtitle}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {t.originality.contribQuestions.map((cq) => (
                <div
                  key={cq.num}
                  className="bg-white rounded-2xl border border-emerald-200 p-4 shadow-xs"
                >
                  <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-black text-xs flex items-center justify-center mb-2">
                    {cq.num}
                  </div>
                  <div className="font-extrabold text-sm text-slate-900 mb-1">{cq.q}</div>
                  <p className="text-xs text-slate-600 leading-relaxed">{cq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Golden Rule Callout */}
          <div className="bg-gradient-to-r from-rose-500 to-amber-500 rounded-2xl p-5 sm:p-6 text-white shadow-md">
            <div className="text-xs font-black uppercase tracking-wider text-amber-100 mb-1 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" />
              {t.originality.goldenRuleTitle}
            </div>
            <p className="text-base sm:text-lg font-extrabold leading-snug mb-2">
              {t.originality.goldenRuleText}
            </p>
            <p className="text-xs sm:text-sm text-rose-50 font-medium">
              {t.originality.goldenRuleSub}
            </p>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            MODULE 4: STUDY CLASSIFICATION LENSES & R&D PURPOSE LAB
        ------------------------------------------------------------------ */}
        <section
          id="section-lenses"
          className="scroll-mt-28 bg-white rounded-3xl border-2 border-indigo-100 p-6 sm:p-8 shadow-sm space-y-6"
        >
          <div>
            <span className="inline-block text-xs font-extrabold text-indigo-700 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full mb-2">
              {t.lenses.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">{t.lenses.title}</h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1">{t.lenses.subtitle}</p>
          </div>

          {/* 3 Lenses Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {t.lenses.threeLenses.map((lens) => (
              <div
                key={lens.num}
                className="rounded-2xl border-2 border-indigo-100 bg-indigo-50/40 p-5"
              >
                <span className="text-xs font-extrabold text-indigo-600">{lens.num}</span>
                <h3 className="text-base font-extrabold text-slate-900 mt-1 mb-1">{lens.name}</h3>
                <p className="text-xs text-slate-600 mb-3">{lens.desc}</p>
                <div className="text-xs font-bold text-indigo-950 bg-white p-3 rounded-xl border border-indigo-100">
                  {lens.example}
                </div>
              </div>
            ))}
          </div>

          {/* OECD 3 R&D Purposes Selector */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5">
            <h3 className="text-lg font-extrabold text-slate-900">{t.lenses.purposesTitle}</h3>
            <p className="text-xs sm:text-sm text-slate-500 mb-4">{t.lenses.purposesSubtitle}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              {t.lenses.purposes.map((p) => {
                const active = selectedPurpose === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPurpose(p.id)}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold border-2 transition-all cursor-pointer ${
                      active
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-300'
                    }`}
                  >
                    {p.name}
                  </button>
                );
              })}
            </div>

            {(() => {
              const currentP =
                t.lenses.purposes.find((p) => p.id === selectedPurpose) || t.lenses.purposes[0];
              return (
                <div className="bg-white rounded-2xl border-2 border-emerald-200 p-5 space-y-2">
                  <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900">
                    {currentP.tag}
                  </span>
                  <h4 className="text-lg font-black text-slate-900">{currentP.name}</h4>
                  <p className="text-sm text-slate-700">{currentP.aim}</p>
                  <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-100 text-xs sm:text-sm font-bold text-emerald-950">
                    💻 {currentP.example}
                  </div>
                </div>
              );
            })()}
          </div>
        </section>

        {/* ------------------------------------------------------------------
            MODULE 5: REPLICATION TRAIL SIMULATOR (1989 COLD FUSION STORY)
        ------------------------------------------------------------------ */}
        <section
          id="section-replication"
          className="scroll-mt-28 bg-white rounded-3xl border-2 border-rose-200/80 p-6 sm:p-8 shadow-sm space-y-6"
        >
          <div>
            <span className="inline-block text-xs font-extrabold text-rose-700 bg-rose-50 border border-rose-200 px-3 py-1 rounded-full mb-2">
              {t.replication.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              {t.replication.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1">{t.replication.subtitle}</p>
          </div>

          {/* Interactive Timeline Illustration & Controls */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 space-y-4">
            <ColdFusionLabIllustration stepIndex={replicationStep} lang={lang} />

            <div className="flex flex-wrap justify-center gap-2">
              {t.replication.timeline.map((step, idx) => (
                <button
                  key={step.year}
                  onClick={() => setReplicationStep(idx)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold border-2 transition-all cursor-pointer ${
                    replicationStep === idx
                      ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  {step.year} — {step.title}
                </button>
              ))}
            </div>

            {(() => {
              const st = t.replication.timeline[replicationStep];
              return (
                <div className="bg-white rounded-2xl border-2 border-slate-200 p-5 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-slate-500">{st.actors}</span>
                    <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-amber-100 text-amber-900">
                      {st.status}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-slate-900">
                    {st.year}: {st.title}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{st.summary}</p>
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm font-bold text-emerald-950">
                    💡 {st.lesson}
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Replication vs Reproducibility + Search Tools */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {t.replication.repVsRepro.map((item) => (
              <div
                key={item.term}
                className="rounded-2xl border-2 border-indigo-100 bg-indigo-50/40 p-4"
              >
                <h4 className="font-extrabold text-indigo-950 text-base mb-1">{item.term}</h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-sky-50/70 border border-sky-200 rounded-2xl p-4">
            <div className="font-extrabold text-sm text-sky-950 mb-1 flex items-center gap-1.5">
              <Search className="w-4 h-4 text-sky-600" />
              {t.replication.searchToolsTitle}
            </div>
            <p className="text-xs text-slate-600 mb-3">{t.replication.searchToolsNote}</p>
            <div className="flex flex-wrap gap-2">
              {t.replication.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1 rounded-full bg-white border border-sky-200 text-xs font-extrabold text-sky-900"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            MODULE 6: GAMIFIED "TASK 1: IS THIS RESEARCH?" (ALL 8 CASES A–H)
        ------------------------------------------------------------------ */}
        <section
          id="section-cases"
          className="scroll-mt-28 bg-white rounded-3xl border-2 border-emerald-200 p-6 sm:p-8 shadow-md space-y-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="inline-block text-xs font-extrabold text-emerald-800 bg-emerald-100 border border-emerald-200 px-3 py-1 rounded-full mb-2">
                {t.cases.badge}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">{t.cases.title}</h2>
              <p className="text-sm sm:text-base text-slate-600 mt-1">{t.cases.subtitle}</p>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-2xl text-center">
              <div className="text-xs font-bold text-emerald-700">
                {lang === 'ar' ? 'الحالات المكتملة' : 'Cases Solved'}
              </div>
              <div className="text-xl font-black text-emerald-900">
                {Object.keys(caseAnswers).length} / 8
              </div>
            </div>
          </div>

          {/* Case Selector Tabs A–H */}
          <div className="flex flex-wrap gap-2">
            {t.cases.items.map((c, idx) => {
              const answered = caseAnswers[c.id];
              const correct = answered === c.answer;
              const isCurrent = activeCaseIdx === idx;
              return (
                <button
                  key={c.id}
                  onClick={() => setActiveCaseIdx(idx)}
                  className={`w-11 h-11 rounded-2xl font-black text-sm border-2 transition-all cursor-pointer flex items-center justify-center ${
                    isCurrent
                      ? 'border-indigo-600 bg-indigo-600 text-white shadow-md scale-105'
                      : answered
                      ? correct
                        ? 'border-emerald-400 bg-emerald-50 text-emerald-800'
                        : 'border-rose-400 bg-rose-50 text-rose-800'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300'
                  }`}
                >
                  {c.id}
                </button>
              );
            })}
          </div>

          {/* Active Case Card */}
          {(() => {
            const currentCase = t.cases.items[activeCaseIdx];
            const userChoice = caseAnswers[currentCase.id];
            const isCorrect = userChoice === currentCase.answer;

            return (
              <div className="bg-slate-50 rounded-2xl border-2 border-slate-200 p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-indigo-600 text-white text-xs font-black">
                    {lang === 'ar' ? `الحالة ${currentCase.id}` : `Case ${currentCase.id}`}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveCaseIdx((prev) => (prev - 1 + 8) % 8)}
                      className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 cursor-pointer"
                      aria-label="Previous Case"
                    >
                      {isRTL ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => setActiveCaseIdx((prev) => (prev + 1) % 8)}
                      className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 cursor-pointer"
                      aria-label="Next Case"
                    >
                      {isRTL ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <p className="text-base sm:text-xl font-extrabold text-slate-900 leading-relaxed">
                  “{currentCase.text}”
                </p>

                {/* 3 Answer Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {t.cases.options.map((opt) => {
                    const chosen = userChoice === opt.id;
                    return (
                      <button
                        key={opt.id}
                        onClick={() =>
                          setCaseAnswers((prev) => ({ ...prev, [currentCase.id]: opt.id }))
                        }
                        className={`p-3.5 rounded-2xl border-2 font-extrabold text-sm transition-all cursor-pointer ${
                          chosen
                            ? opt.id === currentCase.answer
                              ? 'bg-emerald-600 text-white border-emerald-600 shadow-md'
                              : 'bg-rose-600 text-white border-rose-600 shadow-md'
                            : 'bg-white text-slate-800 border-slate-200 hover:border-indigo-400'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {/* Instant Case Explanation */}
                {userChoice && (
                  <div
                    className={`p-4 sm:p-5 rounded-2xl border-2 space-y-2 ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                        : 'bg-rose-50 border-rose-300 text-rose-950'
                    }`}
                  >
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <span className="font-black text-sm">
                        {isCorrect
                          ? lang === 'ar'
                            ? '🎉 أحسنت! إجابة صحيحة (+25 XP)'
                            : '🎉 Spot On! Correct Answer (+25 XP)'
                          : lang === 'ar'
                          ? '💡 راجع التحليل العلمي أدناه:'
                          : '💡 Check the scientific breakdown:'}
                      </span>
                      <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-white/80">
                        {currentCase.purpose}
                      </span>
                    </div>
                    <div className="text-xs font-bold opacity-85">
                      {lang === 'ar' ? 'الركن المفقود: ' : 'Missing Pillar: '}
                      {currentCase.missing}
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed">{currentCase.explanation}</p>
                  </div>
                )}
              </div>
            );
          })()}
        </section>

        {/* ------------------------------------------------------------------
            MODULE 7: CAPSTONE LAUNCHPAD, AI RULES & 10-BOX TEAM CANVAS
        ------------------------------------------------------------------ */}
        <section
          id="section-capstone"
          className="scroll-mt-28 bg-white rounded-3xl border-2 border-indigo-200 p-6 sm:p-8 shadow-sm space-y-6"
        >
          <div>
            <span className="inline-block text-xs font-extrabold text-indigo-700 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full mb-2">
              {t.capstone.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              {t.capstone.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1">{t.capstone.subtitle}</p>
          </div>

          {/* AI Ethics Traffic Light */}
          <div className="space-y-3">
            <h3 className="text-lg font-extrabold text-slate-900">{t.capstone.aiTitle}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Allowed */}
              <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/60 p-5">
                <div className="flex items-center gap-2 font-black text-emerald-900 text-sm mb-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  {t.capstone.aiAllowedTitle}
                </div>
                <ul className="space-y-2">
                  {t.capstone.aiAllowed.map((rule, i) => (
                    <li key={i} className="text-xs sm:text-sm text-slate-700 flex items-start gap-2">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Forbidden */}
              <div className="rounded-2xl border-2 border-rose-200 bg-rose-50/60 p-5">
                <div className="flex items-center gap-2 font-black text-rose-900 text-sm mb-3">
                  <XCircle className="w-5 h-5 text-rose-600" />
                  {t.capstone.aiForbiddenTitle}
                </div>
                <ul className="space-y-2">
                  {t.capstone.aiForbidden.map((rule, i) => (
                    <li key={i} className="text-xs sm:text-sm text-slate-700 flex items-start gap-2">
                      <span className="text-rose-600 font-bold">✕</span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Interactive 10-Box Team Contribution Canvas */}
          <div className="bg-slate-50 rounded-2xl border-2 border-indigo-100 p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-black text-slate-900">{t.capstone.canvasTitle}</h3>
                <p className="text-xs sm:text-sm text-slate-600">{t.capstone.canvasSubtitle}</p>
              </div>
              <button
                onClick={handleCopyCanvas}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-sm cursor-pointer transition-all"
              >
                {copiedCanvas ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedCanvas ? t.capstone.copiedBtn : t.capstone.copyBtn}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {t.capstone.canvasFields.map((field) => (
                <div key={field.key} className="bg-white rounded-xl border border-slate-200 p-3.5">
                  <label className="block text-xs font-extrabold text-indigo-950 mb-1.5">
                    {field.label}
                  </label>
                  <input
                    type="text"
                    value={canvasData[field.key]}
                    onChange={(e) =>
                      setCanvasData((prev) => ({ ...prev, [field.key]: e.target.value }))
                    }
                    placeholder={field.placeholder}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Exit Ticket & Before Lecture 2 Checklist */}
          <div className="bg-amber-50/80 border-2 border-amber-200 rounded-2xl p-5">
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mb-3 flex items-center gap-2">
              <ClipboardCheck className="w-5 h-5 text-amber-600" />
              {t.capstone.exitTitle}
            </h3>
            <div className="space-y-2">
              {t.capstone.exitItems.map((task, idx) => {
                const done = !!exitChecklist[idx];
                return (
                  <button
                    key={idx}
                    onClick={() =>
                      setExitChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }))
                    }
                    className={`w-full p-3 rounded-xl border text-start flex items-start gap-3 transition-all cursor-pointer ${
                      done
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950 line-through opacity-80'
                        : 'bg-white border-amber-200 text-slate-800 hover:border-amber-400'
                    }`}
                  >
                    <CheckCircle2
                      className={`w-5 h-5 shrink-0 mt-0.5 ${
                        done ? 'text-emerald-600' : 'text-slate-300'
                      }`}
                    />
                    <span className="text-xs sm:text-sm font-semibold">{task}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}