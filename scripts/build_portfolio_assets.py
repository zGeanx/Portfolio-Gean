from __future__ import annotations

from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    HRFlowable,
    KeepTogether,
    Paragraph,
    SimpleDocTemplate,
)


ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"

INK = colors.HexColor("#111111")
BODY_COLOR = colors.HexColor("#1A1A1A")
RULE_COLOR = colors.HexColor("#222222")
LINK_HEX = "#1A4D8F"


def link(href: str, label: str) -> str:
    return f'<link href="{href}" color="{LINK_HEX}">{label}</link>'


WHATSAPP = link("https://wa.me/5553991863766", "+55 (53) 99186-3766")
EMAIL = link("mailto:geanlucadias12@gmail.com", "geanlucadias12@gmail.com")
GITHUB = link("https://github.com/zGeanx", "github.com/zGeanx")
LINKEDIN = link(
    "https://www.linkedin.com/in/gean-luca-a758b5215", "linkedin.com/in/gean-luca-a758b5215"
)
FOLGAS_DEMO = link("https://sistema-de-folgas.pages.dev/", "sistema-de-folgas.pages.dev")
FOLGAS_CODE = link(
    "https://github.com/zGeanx/Sistema_De_Folgas", "github.com/zGeanx/Sistema_De_Folgas"
)
PULSO_DEMO = link("https://www.pulso-tv.online/", "www.pulso-tv.online")
PULSO_API = link("https://api.pulso-tv.online/", "api.pulso-tv.online")
# A branch padrão do repositório ainda é a versão antiga; a atual é a v2.
PULSO_CODE = link("https://github.com/zGeanx/pulso-tv/tree/v2", "github.com/zGeanx/pulso-tv/tree/v2")
BOOKS_DEMO = link("https://books-library.geanluca.dev/", "books-library.geanluca.dev")
BOOKS_CODE = link("https://github.com/zGeanx/Books-Library", "github.com/zGeanx/Books-Library")

FOLGAS_TECH = "React, Vite, Python, Django, Django REST Framework, JWT, PostgreSQL, Supabase, Cloudflare Pages."
PULSO_TECH = "React, TypeScript, TanStack Start, Vite, Tailwind CSS, Hono, Node.js, Express, JWT, Zod, SQL, Cloudflare D1, MySQL, Cloudflare Workers."
BOOKS_TECH = "Next.js, TypeScript, Python, Flask, SQLite, Docker, Tailwind CSS, shadcn/ui."

RESUMES = [
    {
        "file": "gean-luca-cv.pdf",
        "title": "Gean Luca - Currículo - Desenvolvedor Full Stack Júnior",
        "subject": "Currículo: Desenvolvedor Full Stack Júnior (React, Next.js, TypeScript, Node.js, Python)",
        "role": "Desenvolvedor Full Stack Júnior | React | Next.js | TypeScript | Node.js | Python",
        "contact": (
            f"Pelotas, RS, Brasil | Disponível para trabalho remoto | WhatsApp: {WHATSAPP}<br/>"
            f"E-mail: {EMAIL} | Portfólio: {link('https://www.geanluca.dev/', 'geanluca.dev')}<br/>"
            f"GitHub: {GITHUB} | LinkedIn: {LINKEDIN}"
        ),
        "summary_heading": "RESUMO PROFISSIONAL",
        "summary": (
            "Desenvolvedor Full Stack Júnior, cursando o último semestre de Análise e Desenvolvimento de Sistemas no Senac RS. "
            "Desenvolvo aplicações web de ponta a ponta, integrando interfaces responsivas em React, Next.js e "
            "TypeScript a APIs REST, autenticação e regras de negócio no back-end com Node.js, Express, Hono, "
            "Python (Django e Flask) e bancos de dados relacionais. Busco posição júnior em "
            "desenvolvimento de software Full Stack."
        ),
        "skills_heading": "COMPETÊNCIAS TÉCNICAS",
        "skills": [
            "<b>Front-end:</b> React, Next.js, TanStack Start, Vue.js, Vinext, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, shadcn/ui, Vite.",
            "<b>Back-end e APIs:</b> Node.js, Express, Hono, Python, Django, Django REST Framework, Flask, Java, APIs REST, JWT, Zod.",
            "<b>Bancos de dados:</b> SQL, PostgreSQL, MySQL, SQLite, Cloudflare D1, Supabase.",
            "<b>Ferramentas e deploy:</b> Git, GitHub, Docker, Cloudflare (Workers e Pages), Render.",
        ],
        "projects_heading": "EXPERIÊNCIA PRÁTICA: PROJETOS PESSOAIS E ACADÊMICOS",
        "projects": [
            (
                "Sistema de Folgas | Full Stack",
                [
                    "Desenvolvi plataforma full stack para solicitação, acompanhamento e aprovação de folgas, estruturando portal público e painel administrativo autenticado por JWT.",
                    "Construí a API REST com Python e Django REST Framework, centralizando regras de negócio, permissões e persistência em PostgreSQL no Supabase.",
                ],
                f"<b>Tecnologias:</b> {FOLGAS_TECH}",
                f"Demonstração: {FOLGAS_DEMO} | Código: {FOLGAS_CODE}",
            ),
            (
                "Pulso TV &amp; API Pulso | Full Stack",
                [
                    "Desenvolvi aplicação web de catálogo de canais e agenda de transmissões ao vivo com rotas de servidor em Cloudflare Workers e player integrado.",
                    "Construí a API REST e o painel administrativo autenticado (JWT e validação com Zod) utilizando Hono, Node.js e Express, com persistência em Cloudflare D1 e MySQL.",
                ],
                f"<b>Tecnologias:</b> {PULSO_TECH}",
                f"Demonstração: {PULSO_DEMO} | API: {PULSO_API} | Código: {PULSO_CODE}",
            ),
            (
                "Books Library | Full Stack",
                [
                    "Desenvolvi, em um teste técnico, a interface em Next.js e TypeScript para consulta e cadastro de livros, integrada a uma API REST em Flask já existente.",
                    "Estendi a API em Python com busca por título e autor sobre SQLite e publiquei a aplicação, com ambiente conteinerizado em Docker.",
                ],
                f"<b>Tecnologias:</b> {BOOKS_TECH}",
                f"Demonstração: {BOOKS_DEMO} | Código: {BOOKS_CODE}",
            ),
        ],
        "education_heading": "FORMAÇÃO ACADÊMICA",
        "education": "<b>Tecnologia em Análise e Desenvolvimento de Sistemas</b> (curso superior) | Senac RS | Cursando o último semestre",
        "languages_heading": "IDIOMAS",
        "languages": "<b>Português:</b> nativo | <b>Inglês:</b> intermediário (leitura de documentação técnica)",
    },
    {
        "file": "gean-luca-cv-en.pdf",
        "title": "Gean Luca - Résumé - Junior Full-Stack Developer",
        "subject": "Résumé: Junior Full-Stack Developer (React, Next.js, TypeScript, Node.js, Python)",
        "role": "Junior Full-Stack Developer | React | Next.js | TypeScript | Node.js | Python",
        "contact": (
            f"Pelotas, RS, Brazil | Available for remote work | WhatsApp: {WHATSAPP}<br/>"
            f"Email: {EMAIL} | Portfolio: {link('https://geanluca.dev/en', 'geanluca.dev/en')}<br/>"
            f"GitHub: {GITHUB} | LinkedIn: {LINKEDIN}"
        ),
        "summary_heading": "SUMMARY",
        "summary": (
            "Junior Full-Stack Developer in the final semester of a Systems Analysis and Development degree at Senac RS. "
            "I build web applications end to end, connecting responsive interfaces in React, Next.js and TypeScript "
            "to REST APIs, authentication and business rules on the back end with Node.js, Express, Hono, Python "
            "(Django and Flask) and relational databases. Seeking a junior full-stack software development role."
        ),
        "skills_heading": "TECHNICAL SKILLS",
        "skills": [
            "<b>Front end:</b> React, Next.js, TanStack Start, Vue.js, Vinext, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, shadcn/ui, Vite.",
            "<b>Back end and APIs:</b> Node.js, Express, Hono, Python, Django, Django REST Framework, Flask, Java, REST APIs, JWT, Zod.",
            "<b>Databases:</b> SQL, PostgreSQL, MySQL, SQLite, Cloudflare D1, Supabase.",
            "<b>Tools and deployment:</b> Git, GitHub, Docker, Cloudflare (Workers and Pages), Render.",
        ],
        "projects_heading": "HANDS-ON EXPERIENCE: PERSONAL AND ACADEMIC PROJECTS",
        "projects": [
            (
                "Sistema de Folgas (days-off management) | Full Stack",
                [
                    "Developed a full-stack platform for requesting, tracking and approving days off, with a public portal and an admin panel authenticated with JWT.",
                    "Built the REST API with Python and Django REST Framework, centralizing business rules, permissions and persistence in PostgreSQL on Supabase.",
                ],
                f"<b>Technologies:</b> {FOLGAS_TECH}",
                f"Demo: {FOLGAS_DEMO} | Code: {FOLGAS_CODE}",
            ),
            (
                "Pulso TV &amp; API Pulso | Full Stack",
                [
                    "Developed a web application with a channel catalog and a live broadcast schedule, with server routes on Cloudflare Workers and an embedded player.",
                    "Built the REST API and the authenticated admin panel (JWT and Zod validation) with Hono, Node.js and Express, persisting data in Cloudflare D1 and MySQL.",
                ],
                f"<b>Technologies:</b> {PULSO_TECH}",
                f"Demo: {PULSO_DEMO} | API: {PULSO_API} | Code: {PULSO_CODE}",
            ),
            (
                "Books Library | Full Stack",
                [
                    "Developed, as part of a technical test, the Next.js and TypeScript interface for browsing and adding books, integrated with an existing Flask REST API.",
                    "Extended the Python API with title and author search over SQLite and deployed the application, with a containerized Docker environment.",
                ],
                f"<b>Technologies:</b> {BOOKS_TECH}",
                f"Demo: {BOOKS_DEMO} | Code: {BOOKS_CODE}",
            ),
        ],
        "education_heading": "EDUCATION",
        "education": "<b>Systems Analysis and Development</b> (undergraduate technology degree) | Senac RS | Final semester in progress",
        "languages_heading": "LANGUAGES",
        "languages": "<b>Portuguese:</b> native | <b>English:</b> intermediate (reading technical documentation)",
    },
]


def register_pdf_fonts() -> None:
    pdfmetrics.registerFont(TTFont("Arial", "C:/Windows/Fonts/arial.ttf"))
    pdfmetrics.registerFont(TTFont("Arial-Bold", "C:/Windows/Fonts/arialbd.ttf"))
    pdfmetrics.registerFontFamily("Arial", normal="Arial", bold="Arial-Bold")


def build_resume(resume: dict) -> Path:
    output = PUBLIC / resume["file"]

    document = SimpleDocTemplate(
        str(output),
        pagesize=A4,
        leftMargin=16 * mm,
        rightMargin=16 * mm,
        topMargin=12.5 * mm,
        bottomMargin=12 * mm,
        title=resume["title"],
        author="Gean Luca",
        subject=resume["subject"],
    )

    base = getSampleStyleSheet()
    name_style = ParagraphStyle(
        "Name",
        parent=base["Title"],
        fontName="Arial-Bold",
        fontSize=19.5,
        leading=22,
        textColor=INK,
        alignment=TA_LEFT,
        spaceAfter=2,
    )
    role_style = ParagraphStyle(
        "Role",
        parent=base["Normal"],
        fontName="Arial-Bold",
        fontSize=10.3,
        leading=13.5,
        textColor=INK,
        spaceAfter=3,
    )
    contact_style = ParagraphStyle(
        "Contact",
        parent=base["Normal"],
        fontName="Arial",
        fontSize=9,
        leading=12.4,
        textColor=BODY_COLOR,
        spaceAfter=0,
    )
    section_style = ParagraphStyle(
        "Section",
        parent=base["Heading2"],
        fontName="Arial-Bold",
        fontSize=10.3,
        leading=12.5,
        textColor=INK,
        spaceBefore=7,
        spaceAfter=1,
    )
    body_style = ParagraphStyle(
        "Body",
        parent=base["BodyText"],
        fontName="Arial",
        fontSize=9.2,
        leading=12.6,
        textColor=BODY_COLOR,
        spaceAfter=1.5,
    )
    skill_style = ParagraphStyle(
        "Skill",
        parent=body_style,
        fontName="Arial",
        fontSize=9.1,
        leading=12.5,
        textColor=BODY_COLOR,
        spaceAfter=1.2,
    )
    first_project_title_style = ParagraphStyle(
        "FirstProjectTitle",
        parent=body_style,
        fontName="Arial-Bold",
        fontSize=9.5,
        leading=12.5,
        textColor=INK,
        spaceBefore=0.5,
        spaceAfter=1.5,
    )
    project_title_style = ParagraphStyle(
        "ProjectTitle",
        parent=first_project_title_style,
        spaceBefore=3.5,
    )
    bullet_style = ParagraphStyle(
        "Bullet",
        parent=body_style,
        fontName="Arial",
        fontSize=9.1,
        leading=12.3,
        textColor=BODY_COLOR,
        leftIndent=11,
        bulletIndent=0,
        spaceAfter=1.2,
    )
    project_meta_style = ParagraphStyle(
        "ProjectMeta",
        parent=body_style,
        fontName="Arial",
        fontSize=8.9,
        leading=12.1,
        textColor=BODY_COLOR,
        leftIndent=11,
        spaceAfter=1.2,
    )
    project_links_style = ParagraphStyle(
        "ProjectLinks",
        parent=body_style,
        fontName="Arial",
        fontSize=8.8,
        leading=12,
        textColor=BODY_COLOR,
        leftIndent=11,
        spaceAfter=3.2,
    )

    def section_heading(title: str) -> list:
        return [
            Paragraph(title, section_style),
            HRFlowable(
                width="100%",
                thickness=0.75,
                color=RULE_COLOR,
                spaceBefore=0,
                spaceAfter=3.5,
            ),
        ]

    project_blocks = []
    for index, (title, bullets, tech_line, links_line) in enumerate(resume["projects"]):
        title_style = first_project_title_style if index == 0 else project_title_style
        block = [Paragraph(title, title_style)]
        for item in bullets:
            block.append(Paragraph(item, bullet_style, bulletText="•"))
        block.append(Paragraph(tech_line, project_meta_style))
        block.append(Paragraph(links_line, project_links_style))
        project_blocks.append(KeepTogether(block))

    story = [
        Paragraph("GEAN LUCA", name_style),
        Paragraph(resume["role"], role_style),
        Paragraph(resume["contact"], contact_style),
        *section_heading(resume["summary_heading"]),
        Paragraph(resume["summary"], body_style),
        *section_heading(resume["skills_heading"]),
        *[Paragraph(line, skill_style) for line in resume["skills"]],
        *section_heading(resume["projects_heading"]),
        *project_blocks,
        *section_heading(resume["education_heading"]),
        Paragraph(resume["education"], body_style),
        *section_heading(resume["languages_heading"]),
        Paragraph(resume["languages"], body_style),
    ]

    document.build(story)
    return output


if __name__ == "__main__":
    register_pdf_fonts()
    for resume in RESUMES:
        print(build_resume(resume))
