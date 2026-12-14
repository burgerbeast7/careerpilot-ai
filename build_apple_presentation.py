import os
import sys
import pptx
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
import win32com.client

OUTPUT_DIR = r"k:\IBM\CareerPilot_AI_Project_Report"
os.makedirs(OUTPUT_DIR, exist_ok=True)
PPTX_PATH = os.path.join(OUTPUT_DIR, "CareerPilot_AI_Apple_Keynote.pptx")
PDF_PATH = os.path.join(OUTPUT_DIR, "CareerPilot_AI_Apple_Keynote.pdf")
FIG_DIR = r"k:\IBM\report_figures"
LOGO_PATH = r"k:\IBM\template_extracted_images\image_0.jpeg"

# Color Palette (Apple Keynote Style)
BG_COLOR = RGBColor(10, 10, 14)       # Deep obsidian midnight
CARD_BG = RGBColor(22, 22, 30)        # Dark bento card fill
CARD_BORDER = RGBColor(45, 45, 60)    # Subtle translucent border
WHITE = RGBColor(245, 245, 247)       # Apple pure white
GRAY = RGBColor(142, 142, 147)        # Apple secondary titanium gray
BLUE = RGBColor(41, 151, 255)         # Apple electric blue
CYAN = RGBColor(0, 210, 255)          # Vibrant cyan
PURPLE = RGBColor(191, 90, 242)       # Apple sunset purple
GREEN = RGBColor(48, 209, 88)         # Apple emerald green
GOLD = RGBColor(255, 159, 10)         # Apple amber gold

def set_slide_background(slide):
    background = slide.background
    fill = background.fill
    fill.solid()
    fill.fore_color.rgb = BG_COLOR

def add_header(slide, tag_text, title_text, subtitle_text=""):
    # Category tag / pill
    if tag_text:
        tx_tag = slide.shapes.add_textbox(Inches(0.8), Inches(0.5), Inches(11.7), Inches(0.4))
        tf_tag = tx_tag.text_frame
        tf_tag.word_wrap = True
        tf_tag.margin_left = tf_tag.margin_top = tf_tag.margin_right = tf_tag.margin_bottom = 0
        p_tag = tf_tag.paragraphs[0]
        p_tag.text = tag_text.upper()
        p_tag.font.name = "Segoe UI"
        p_tag.font.size = Pt(11)
        p_tag.font.bold = True
        p_tag.font.color.rgb = CYAN

    # Main bold Title
    tx_title = slide.shapes.add_textbox(Inches(0.8), Inches(0.85), Inches(11.7), Inches(0.8))
    tf_title = tx_title.text_frame
    tf_title.word_wrap = True
    tf_title.margin_left = tf_title.margin_top = tf_title.margin_right = tf_title.margin_bottom = 0
    p_title = tf_title.paragraphs[0]
    p_title.text = title_text
    p_title.font.name = "Segoe UI"
    p_title.font.size = Pt(32)
    p_title.font.bold = True
    p_title.font.color.rgb = WHITE

    # Subtitle
    if subtitle_text:
        tx_sub = slide.shapes.add_textbox(Inches(0.8), Inches(1.6), Inches(11.7), Inches(0.5))
        tf_sub = tx_sub.text_frame
        tf_sub.word_wrap = True
        tf_sub.margin_left = tf_sub.margin_top = tf_sub.margin_right = tf_sub.margin_bottom = 0
        p_sub = tf_sub.paragraphs[0]
        p_sub.text = subtitle_text
        p_sub.font.name = "Segoe UI"
        p_sub.font.size = Pt(15)
        p_sub.font.color.rgb = GRAY

def add_bento_card(slide, left, top, width, height, title, body="", badge="", badge_color=BLUE, body_size=11.5):
    card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height)
    card.adjustments[0] = 0.04
    card.fill.solid()
    card.fill.fore_color.rgb = CARD_BG
    card.line.color.rgb = CARD_BORDER
    card.line.width = Pt(1.2)
    
    tf = card.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = MSO_ANCHOR.TOP
    tf.margin_left = Inches(0.26)
    tf.margin_top = Inches(0.20)
    tf.margin_right = Inches(0.26)
    tf.margin_bottom = Inches(0.16)

    if badge:
        p_b = tf.paragraphs[0]
        p_b.alignment = PP_ALIGN.LEFT
        p_b.text = badge.upper()
        p_b.font.name = "Segoe UI"
        p_b.font.size = Pt(9.5)
        p_b.font.bold = True
        p_b.font.color.rgb = badge_color
        p_b.space_after = Pt(3)
        p_t = tf.add_paragraph()
    else:
        p_t = tf.paragraphs[0]

    p_t.alignment = PP_ALIGN.LEFT
    p_t.text = title
    p_t.font.name = "Segoe UI"
    p_t.font.size = Pt(17)
    p_t.font.bold = True
    p_t.font.color.rgb = WHITE
    p_t.space_after = Pt(5)

    if body:
        p_body = tf.add_paragraph()
        p_body.alignment = PP_ALIGN.LEFT
        p_body.text = body
        p_body.font.name = "Segoe UI"
        p_body.font.size = Pt(body_size)
        p_body.font.color.rgb = GRAY

    return card

def add_white_frame(slide, left, top, width, height, border_color=CARD_BORDER):
    frame = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height)
    frame.adjustments[0] = 0.03
    frame.fill.solid()
    frame.fill.fore_color.rgb = RGBColor(255, 255, 255)
    frame.line.color.rgb = border_color
    frame.line.width = Pt(1.2)
    return frame

def build_presentation():
    print("Creating Apple-Style Presentation...")
    prs = pptx.Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank_layout = prs.slide_layouts[6]

    # ==============================================================================
    # SLIDE 1: HERO / TITLE SLIDE (Apple Keynote Style)
    # ==============================================================================
    s1 = prs.slides.add_slide(blank_layout)
    set_slide_background(s1)

    # University logo top-left
    if os.path.exists(LOGO_PATH):
        s1.shapes.add_picture(LOGO_PATH, Inches(0.8), Inches(0.8), width=Inches(1.2))

    # Badge Pill
    pill = s1.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(2.2), Inches(0.9), Inches(7.2), Inches(0.45))
    pill.fill.solid()
    pill.fill.fore_color.rgb = RGBColor(25, 30, 45)
    pill.line.color.rgb = BLUE
    pill.line.width = Pt(1)
    tf_pill = pill.text_frame
    p_pill = tf_pill.paragraphs[0]
    p_pill.text = "IBM SKILLSBUILD AI AUTOMATION INTERNSHIP  •  BHARATCARES & AICTE"
    p_pill.font.name = "Segoe UI"
    p_pill.font.size = Pt(10)
    p_pill.font.bold = True
    p_pill.font.color.rgb = CYAN
    p_pill.alignment = PP_ALIGN.CENTER

    # Giant Apple Title
    tx_title = s1.shapes.add_textbox(Inches(0.8), Inches(2.3), Inches(11.7), Inches(2.2))
    tf = tx_title.text_frame
    tf.word_wrap = True
    tf.margin_left = tf.margin_top = 0
    p1 = tf.paragraphs[0]
    p1.text = "CareerPilot AI."
    p1.font.name = "Segoe UI"
    p1.font.size = Pt(64)
    p1.font.bold = True
    p1.font.color.rgb = WHITE

    p2 = tf.add_paragraph()
    p2.text = "The Intelligent Agentic Career Copilot."
    p2.font.name = "Segoe UI"
    p2.font.size = Pt(28)
    p2.font.color.rgb = GRAY
    p2.space_before = Pt(8)

    # Footer Metadata Card
    meta_box = s1.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(5.3), Inches(11.733), Inches(1.4))
    meta_box.fill.solid()
    meta_box.fill.fore_color.rgb = CARD_BG
    meta_box.line.color.rgb = CARD_BORDER
    tf_meta = meta_box.text_frame
    tf_meta.word_wrap = True
    tf_meta.margin_left = Inches(0.4)
    tf_meta.margin_top = Inches(0.2)
    
    pm1 = tf_meta.paragraphs[0]
    pm1.text = "KUNAL CHAUHAN  •  University Roll No: 23015103036"
    pm1.font.name = "Segoe UI"
    pm1.font.size = Pt(13)
    pm1.font.bold = True
    pm1.font.color.rgb = WHITE

    pm2 = tf_meta.add_paragraph()
    pm2.text = "Department of Computer Science & Engineering  |  Himachal Pradesh Technical University (HPTU), Hamirpur"
    pm2.font.name = "Segoe UI"
    pm2.font.size = Pt(11)
    pm2.font.color.rgb = GRAY
    pm2.space_before = Pt(4)

    pm3 = tf_meta.add_paragraph()
    pm3.text = "6-Week IBM SkillsBuild AI Automation & Intelligent Solutions Internship  •  BharatCares & AICTE (22 June – 31 July 2026)"
    pm3.font.name = "Segoe UI"
    pm3.font.size = Pt(10.5)
    pm3.font.color.rgb = CYAN
    pm3.space_before = Pt(4)

    # ==============================================================================
    # SLIDE 2: INTERNSHIP CREDENTIALS ("Where & How CareerPilot AI Was Built")
    # ==============================================================================
    s_cred = prs.slides.add_slide(blank_layout)
    set_slide_background(s_cred)
    add_header(s_cred, "Industrial Internship Credentials", "Engineered during the IBM SkillsBuild AI Internship.",
               "A national 6-week intensive initiative conducted by BharatCares in association with AICTE & IBM.")

    # Left Column: Bento Cards
    add_bento_card(s_cred, Inches(0.8), Inches(2.25), Inches(6.8), Inches(1.45),
                   "Official Internship Program",
                   "Completed the 6-Week 'IBM SkillsBuild AI Automation & Intelligent Solutions Internship' (22nd June to 31st July 2026). Hands-on mastery in enterprise AI, agents, and cloud.",
                   badge="Cert: BHIBMAC03223  |  Plan: PLAN-9F143E6D240C", badge_color=CYAN, body_size=11)

    add_bento_card(s_cred, Inches(0.8), Inches(3.82), Inches(6.8), Inches(1.68),
                   "Organizing & Regulatory Leadership",
                   "• BharatCares (SMEC Trust) — Implementing Partner (Ms. Shrilakshmi Nair, Sr. Mgr CSR)\n• AICTE — National APEX Body (Dr. Buddha Chandrasekhar, Chief Coordinating Officer)\n• IBM SkillsBuild — Enterprise Curriculum & Technology Partner",
                   badge="Tripartite Collaboration", badge_color=BLUE, body_size=10.8)

    add_bento_card(s_cred, Inches(0.8), Inches(5.62), Inches(6.8), Inches(1.30),
                   "Academic & Technical Ownership",
                   "Solely authored and engineered by Kunal Chauhan (Roll No. 23015103036) under the Department of Computer Science & Engineering, HPTU Hamirpur.",
                   badge="HPTU Hamirpur", badge_color=GREEN, body_size=11)

    # Right Column: Certificate Image (sized by height so it fits 100% inside the card)
    cert_img = os.path.join(FIG_DIR, "certificate_bharatcares_aicte.png")
    if os.path.exists(cert_img):
        card_cert = s_cred.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(7.85), Inches(2.25), Inches(4.65), Inches(4.67))
        card_cert.adjustments[0] = 0.03
        card_cert.fill.solid()
        card_cert.fill.fore_color.rgb = CARD_BG
        card_cert.line.color.rgb = CARD_BORDER
        s_cred.shapes.add_picture(cert_img, Inches(8.60), Inches(2.38), height=Inches(4.40))

    # ==============================================================================
    # SLIDE 3: THE PROBLEM ("The Reality Today.")
    # ==============================================================================
    s2 = prs.slides.add_slide(blank_layout)
    set_slide_background(s2)
    add_header(s2, "The Challenge", "The placement preparation pipeline is broken.", "Why traditional career coaching and generic AI wrappers fail engineering students.")

    add_bento_card(s2, Inches(0.8), Inches(2.4), Inches(3.6), Inches(4.3),
                   "70%+ Resumes Silently Filtered",
                   "Applicant Tracking Systems (ATS) algorithmically discard over 70% of candidate resumes before a human recruiter ever sees them. Minor formatting flaws and missing keyword densities cause instant rejections.",
                   badge="Algorithmic Barrier", badge_color=RGBColor(255, 69, 58))

    add_bento_card(s2, Inches(4.8), Inches(2.4), Inches(3.6), Inches(4.3),
                   "Invisible Competency Gaps",
                   "Undergraduate students lack objective visibility into what corporate tech stacks demand (FastAPI, Docker, Microservices, Cloud). Syllabi lag behind industry hiring standards, creating severe employability gaps.",
                   badge="Curriculum Disconnect", badge_color=GOLD)

    add_bento_card(s2, Inches(8.8), Inches(2.4), Inches(3.6), Inches(4.3),
                   "No Objective Feedback",
                   "One-on-one mentorship is unfeasible at university scale (1:100+ counselor ratios). Generic AI wrappers hallucinate, lack stateful tracking, and fail to evaluate candidates on corporate STAR interview rubrics.",
                   badge="Evaluation Bottleneck", badge_color=PURPLE)

    # ==============================================================================
    # SLIDE 4: THE SOLUTION ("Introducing CareerPilot AI.")
    # ==============================================================================
    s4_sol = prs.slides.add_slide(blank_layout)
    set_slide_background(s4_sol)
    add_header(s4_sol, "The Breakthrough", "CareerPilot AI: Intelligence, amplified.", "A unified multi-agent career copilot engineered for placement excellence.")

    add_bento_card(s4_sol, Inches(0.8), Inches(2.3), Inches(5.1), Inches(1.4),
                   "Autonomous Multi-Agent Mesh",
                   "5 specialized agents collaborate to parse resumes, audit skill gaps, and conduct STAR mock interviews.",
                   badge="Architecture", badge_color=BLUE)

    add_bento_card(s4_sol, Inches(0.8), Inches(3.9), Inches(5.1), Inches(1.4),
                   "Deterministic Evaluation",
                   "Mathematical formulas for ATS scoring, filler-word penalties, and a composite Job Readiness Index.",
                   badge="Scoring", badge_color=GREEN)

    add_bento_card(s4_sol, Inches(0.8), Inches(5.5), Inches(5.1), Inches(1.4),
                   "Real-Time SSE Streaming",
                   "Live background agent deliberations and Recharts radar metrics streamed directly to the dashboard.",
                   badge="Experience", badge_color=CYAN)

    dash_print = os.path.join(FIG_DIR, "fig_4_7_dashboard_print.png")
    if os.path.exists(dash_print):
        add_white_frame(s4_sol, Inches(6.15), Inches(2.3), Inches(6.35), Inches(4.6), BLUE)
        s4_sol.shapes.add_picture(dash_print, Inches(6.30), Inches(2.92), width=Inches(6.05))

    # ==============================================================================
    # SLIDE 5: SYSTEM ARCHITECTURE & CLOUD TOPOLOGY
    # ==============================================================================
    s5_arch = prs.slides.add_slide(blank_layout)
    set_slide_background(s5_arch)
    add_header(s5_arch, "System Design & Cloud", "Five-layer microservices & multi-LLM cloud.", "Decoupled Vercel + Render + MongoDB Atlas stack with Unified AIFactory failover.")

    arch_img = os.path.join(FIG_DIR, "fig_3_1_system_architecture.png")
    if os.path.exists(arch_img):
        add_white_frame(s5_arch, Inches(0.8), Inches(2.2), Inches(7.7), Inches(4.6), CARD_BORDER)
        s5_arch.shapes.add_picture(arch_img, Inches(0.95), Inches(2.42), width=Inches(7.4))

    add_bento_card(s5_arch, Inches(8.8), Inches(2.2), Inches(3.7), Inches(2.2),
                   "Decoupled Cloud Stack",
                   "React 18 TypeScript SPA on Vercel Edge CDN + FastAPI asynchronous Python 3.12 gateway on Render with MongoDB Atlas & ReportLab PDF.",
                   badge="Deployment", badge_color=BLUE)

    add_bento_card(s5_arch, Inches(8.8), Inches(4.6), Inches(3.7), Inches(2.2),
                   "Unified AI Factory",
                   "50ms circuit-breaker failover across IBM Watsonx.ai, Groq Llama-3, Google Gemini Flash, and offline deterministic heuristics.",
                   badge="Zero Downtime", badge_color=GOLD)

    # ==============================================================================
    # SLIDE 6: MULTI-AGENT ORCHESTRATION & THE 5 AGENTS
    # ==============================================================================
    s6_mesh = prs.slides.add_slide(blank_layout)
    set_slide_background(s6_mesh)
    add_header(s6_mesh, "Agentic Mesh", "Master Orchestrator & 5 specialized agents.", "Non-blocking asyncio coordination streamed in real time via Server-Sent Events (SSE).")

    mesh_img = os.path.join(FIG_DIR, "fig_3_2_multi_agent_mesh.png")
    if os.path.exists(mesh_img):
        add_white_frame(s6_mesh, Inches(0.8), Inches(2.2), Inches(7.4), Inches(4.6), CARD_BORDER)
        s6_mesh.shapes.add_picture(mesh_img, Inches(0.98), Inches(2.48), width=Inches(7.04))

    add_bento_card(s6_mesh, Inches(8.45), Inches(2.2), Inches(4.05), Inches(4.6),
                   "Five Specialized Agents",
                   "1. Resume Parser: Lossless PyMuPDF to JSON.\n2. ATS Evaluator: Keyword recall & layout audit.\n3. Skill Gap Auditor: Recharts polar gap vectors.\n4. Roadmap Agent: 2–8 week adaptive study plans.\n5. STAR Interview Coach: Rubric & filler penalty.\n\nSSE Events: start → active → progress → complete.",
                   badge="Multi-Agent Team", badge_color=CYAN)

    # ==============================================================================
    # SLIDE 7: ATS ENGINE & STAR BEHAVIORAL INTERVIEW COACH
    # ==============================================================================
    s7_core = prs.slides.add_slide(blank_layout)
    set_slide_background(s7_core)
    add_header(s7_core, "Core Intelligence", "Deterministic ATS & STAR interview rubrics.", "Eliminating subjective evaluations through transparent mathematical scoring.")

    star_img = os.path.join(FIG_DIR, "fig_3_4_star_framework.png")
    if os.path.exists(star_img):
        s7_core.shapes.add_picture(star_img, Inches(0.8), Inches(2.3), width=Inches(7.3))

    add_bento_card(s7_core, Inches(8.35), Inches(2.3), Inches(4.15), Inches(2.15),
                   "ATS Compatibility Formula",
                   "S_ATS = 0.40*K_d + 0.30*F_s + 0.30*R_sem\nAudits keyword density, structural layout compliance, and semantic role relevance.",
                   badge="Equation 3.1", badge_color=BLUE)

    add_bento_card(s7_core, Inches(8.35), Inches(4.65), Inches(4.15), Inches(2.15),
                   "STAR & Filler Penalty",
                   "S_STAR = 0.20*Sit + 0.20*Task + 0.35*Act + 0.25*Res - P_filler\nPenalizes verbal crutches with zero demographic bias.",
                   badge="Equation 3.2", badge_color=GREEN)

    # ==============================================================================
    # SLIDE 8: THE JOB READINESS INDEX ("One Unified Metric.")
    # ==============================================================================
    s8_jri = prs.slides.add_slide(blank_layout)
    set_slide_background(s8_jri)
    add_header(s8_jri, "Composite Scoring", "The Job Readiness Index (JRI).", "Synthesizing candidate placement readiness into a single predictive score.")

    read_img = os.path.join(FIG_DIR, "fig_3_3_readiness_model.png")
    if os.path.exists(read_img):
        add_white_frame(s8_jri, Inches(0.8), Inches(2.3), Inches(7.2), Inches(4.5), CARD_BORDER)
        s8_jri.shapes.add_picture(read_img, Inches(0.95), Inches(3.25), width=Inches(6.9))

    add_bento_card(s8_jri, Inches(8.3), Inches(2.3), Inches(4.2), Inches(4.5),
                   "Tri-Factor Model",
                   "JRI = 0.35 * S_ATS\n     + 0.30 * S_Roadmap\n     + 0.35 * S_Interview\n\nReadiness Tiers:\n• Elite Contender: 85 – 100%\n• Placement Ready: 70 – 84%\n• Developing: 50 – 69%\n• Needs Foundation: < 50%\n\nContinuous telemetry tracked in MongoDB Atlas.",
                   badge="Equation 3.3", badge_color=PURPLE)

    # ==============================================================================
    # SLIDE 9: EMPIRICAL BENCHMARKS ("The Numbers Speak.")
    # ==============================================================================
    s9_bench = prs.slides.add_slide(blank_layout)
    set_slide_background(s9_bench)
    add_header(s9_bench, "Empirical Validation", "Sub-second latency. Proven ATS uplift.", "Measured across 100 inference trials & 50 simulated undergraduate placement cycles.")

    lat_img = os.path.join(FIG_DIR, "fig_4_3_latency_benchmark.png")
    if os.path.exists(lat_img):
        add_white_frame(s9_bench, Inches(0.8), Inches(2.25), Inches(5.75), Inches(3.15), CARD_BORDER)
        s9_bench.shapes.add_picture(lat_img, Inches(0.92), Inches(2.35), width=Inches(5.5))

    ats_img = os.path.join(FIG_DIR, "fig_4_4_ats_trajectory.png")
    if os.path.exists(ats_img):
        add_white_frame(s9_bench, Inches(6.75), Inches(2.25), Inches(5.75), Inches(3.15), CARD_BORDER)
        s9_bench.shapes.add_picture(ats_img, Inches(6.88), Inches(2.70), width=Inches(5.5))

    add_bento_card(s9_bench, Inches(0.8), Inches(5.60), Inches(11.7), Inches(1.32),
                   "Key Cohort Outcomes (N = 50 Resumes)",
                   "Mean ATS score improved from 54.2% (Raw) → 94.6% (Optimized)  •  Groq LPU mean latency: 620 ms  •  IBM Watsonx.ai: 1150 ms  •  100% Uptime.",
                   badge="Validated Results", badge_color=GREEN)

    # ==============================================================================
    # SLIDE 10: TEST COVERAGE & TECH STACK DISTRIBUTION
    # ==============================================================================
    s10_qa = prs.slides.add_slide(blank_layout)
    set_slide_background(s10_qa)
    add_header(s10_qa, "Quality Assurance", "94.2% test coverage & balanced stack.", "All 8 architectural subsystems & 7 core QA test cases (TC-01 to TC-07) verified.")

    cov_img = os.path.join(FIG_DIR, "fig_4_1_feature_coverage.png")
    if os.path.exists(cov_img):
        add_white_frame(s10_qa, Inches(0.8), Inches(2.22), Inches(5.95), Inches(3.22), CARD_BORDER)
        s10_qa.shapes.add_picture(cov_img, Inches(0.95), Inches(2.30), width=Inches(5.65))

    tech_img = os.path.join(FIG_DIR, "fig_4_2_tech_distribution.png")
    if os.path.exists(tech_img):
        add_white_frame(s10_qa, Inches(6.95), Inches(2.22), Inches(5.55), Inches(3.22), CARD_BORDER)
        s10_qa.shapes.add_picture(tech_img, Inches(7.08), Inches(2.60), width=Inches(5.3))

    add_bento_card(s10_qa, Inches(0.8), Inches(5.60), Inches(11.7), Inches(1.32),
                   "Verification Summary",
                   "100% module pass rate across PyMuPDF extraction, Recharts Skill Radar, AIFactory timeout failover (HTTP 408), STAR scoring, Kanban sync & ReportLab PDF export.",
                   badge="TC-01 to TC-07 PASSED", badge_color=CYAN, body_size=11)

    # ==============================================================================
    # SLIDE 11: UN SDGs & FUTURE ROADMAP ("Impact & The Road Ahead.")
    # ==============================================================================
    s11_impact = prs.slides.add_slide(blank_layout)
    set_slide_background(s11_impact)
    add_header(s11_impact, "Impact & Roadmap", "Societal alignment & v2.0 trajectory.", "Advancing UN Sustainable Development Goals while scaling toward multimodal AI.")

    add_bento_card(s11_impact, Inches(0.8), Inches(2.3), Inches(5.65), Inches(2.2),
                   "SDG 4: Quality Education",
                   "Democratizes elite 24/7 placement coaching for every undergraduate regardless of college resources, replacing costly $30–$90/mo paywalls.",
                   badge="Global Goal 4", badge_color=RGBColor(197, 25, 45))

    add_bento_card(s11_impact, Inches(6.85), Inches(2.3), Inches(5.65), Inches(2.2),
                   "SDG 8: Decent Work & Growth",
                   "Bridges the engineering employability gap by aligning candidate competencies with live corporate tech stacks and reducing ATS rejections.",
                   badge="Global Goal 8", badge_color=RGBColor(162, 25, 66))

    add_bento_card(s11_impact, Inches(0.8), Inches(4.7), Inches(5.65), Inches(2.1),
                   "Voice AI Avatar & Job Scraping",
                   "WebRTC real-time spoken mock interviews (<300 ms latency) + automated campus job portal scraping & resume tailoring.",
                   badge="Future v2.0", badge_color=CYAN)

    add_bento_card(s11_impact, Inches(6.85), Inches(4.7), Inches(5.65), Inches(2.1),
                   "GitHub Auditor & Enterprise RAG",
                   "Automated AST repository cleanliness audits + Retrieval-Augmented Generation over alumni placement & exam archives.",
                   badge="Future v2.0", badge_color=PURPLE)

    # ==============================================================================
    # SLIDE 12: CONCLUSION & THANK YOU
    # ==============================================================================
    s16 = prs.slides.add_slide(blank_layout)
    set_slide_background(s16)

    tx_end = s16.shapes.add_textbox(Inches(0.8), Inches(1.8), Inches(11.7), Inches(2.5))
    tf_end = tx_end.text_frame
    tf_end.margin_left = tf_end.margin_top = 0
    pe1 = tf_end.paragraphs[0]
    pe1.text = "CareerPilot AI."
    pe1.font.name = "Segoe UI"
    pe1.font.size = Pt(64)
    pe1.font.bold = True
    pe1.font.color.rgb = WHITE

    pe2 = tf_end.add_paragraph()
    pe2.text = "Empowering the next generation of engineers."
    pe2.font.name = "Segoe UI"
    pe2.font.size = Pt(24)
    pe2.font.color.rgb = CYAN
    pe2.space_before = Pt(8)

    card_fin = s16.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(4.35), Inches(11.733), Inches(2.4))
    card_fin.fill.solid()
    card_fin.fill.fore_color.rgb = CARD_BG
    card_fin.line.color.rgb = CARD_BORDER
    tf_fin = card_fin.text_frame
    tf_fin.margin_left = Inches(0.4)
    tf_fin.margin_top = Inches(0.2)

    pf1 = tf_fin.paragraphs[0]
    pf1.text = "Created by KUNAL CHAUHAN (University Roll No. 23015103036)"
    pf1.font.name = "Segoe UI"
    pf1.font.size = Pt(13.5)
    pf1.font.bold = True
    pf1.font.color.rgb = WHITE

    pf2 = tf_fin.add_paragraph()
    pf2.text = "B.Tech Computer Science & Engineering  •  Himachal Pradesh Technical University (HPTU), Hamirpur"
    pf2.font.name = "Segoe UI"
    pf2.font.size = Pt(11)
    pf2.font.color.rgb = GRAY
    pf2.space_before = Pt(3)

    pf3 = tf_fin.add_paragraph()
    pf3.text = "Developed during 6-Week IBM SkillsBuild AI Automation & Intelligent Solutions Internship (Cert: BHIBMAC03223  •  Plan: PLAN-9F143E6D240C)"
    pf3.font.name = "Segoe UI"
    pf3.font.size = Pt(11)
    pf3.font.bold = True
    pf3.font.color.rgb = CYAN
    pf3.space_before = Pt(3)

    pf4 = tf_fin.add_paragraph()
    pf4.text = "Conducted by BharatCares (by SMEC Trust) in association with AICTE & IBM SkillsBuild  •  22 June – 31 July 2026"
    pf4.font.name = "Segoe UI"
    pf4.font.size = Pt(10.5)
    pf4.font.color.rgb = BLUE
    pf4.space_before = Pt(3)

    pf5 = tf_fin.add_paragraph()
    pf5.text = "GitHub: https://github.com/burgerbeast7/careerpilot-ai  •  Thank You! Open for Questions & Discussion."
    pf5.font.name = "Segoe UI"
    pf5.font.size = Pt(11)
    pf5.font.bold = True
    pf5.font.color.rgb = GREEN
    pf5.space_before = Pt(4)

    # Save PPTX
    print(f"Saving PPTX to {PPTX_PATH}...")
    prs.save(PPTX_PATH)
    print("PPTX saved successfully!")

    # Convert to PDF using PowerPoint COM
    print(f"Exporting PPTX to PDF via PowerPoint COM:\n{PDF_PATH}...")
    try:
        ppt_app = win32com.client.Dispatch("PowerPoint.Application")
        pres = ppt_app.Presentations.Open(os.path.abspath(PPTX_PATH), WithWindow=False)
        pres.SaveAs(os.path.abspath(PDF_PATH), 32) # 32 = ppSaveAsPDF
        pres.Close()
        ppt_app.Quit()
        print(f"PDF exported successfully! Size: {os.path.getsize(PDF_PATH)/(1024*1024):.2f} MB")
    except Exception as e:
        print(f"PowerPoint PDF export warning: {e}")

if __name__ == "__main__":
    build_presentation()
