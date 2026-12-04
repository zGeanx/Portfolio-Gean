from __future__ import annotations

import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont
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
PUBLIC_PDF = ROOT / "public" / "gean-luca-cv.pdf"
OG_OUTPUT = ROOT / "public" / "og-image.png"

INK = colors.HexColor("#111111")
BODY_COLOR = colors.HexColor("#1A1A1A")
RULE_COLOR = colors.HexColor("#222222")
LINK_HEX = "#1A4D8F"


def register_pdf_fonts() -> None:
    pdfmetrics.registerFont(TTFont("Arial", "C:/Windows/Fonts/arial.ttf"))
    pdfmetrics.registerFont(TTFont("Arial-Bold", "C:/Windows/Fonts/arialbd.ttf"))
    pdfmetrics.registerFontFamily("Arial", normal="Arial", bold="Arial-Bold")


def build_resume() -> None:
    PUBLIC_PDF.parent.mkdir(parents=True, exist_ok=True)
    register_pdf_fonts()

    document = SimpleDocTemplate(
        str(PUBLIC_PDF),
        pagesize=A4,
        leftMargin=16 * mm,
        rightMargin=16 * mm,
        topMargin=12.5 * mm,
        bottomMargin=12 * mm,
        title="Gean Luca - Currículo - Desenvolvedor Full Stack Júnior",
        author="Gean Luca",
        subject="Currículo: Desenvolvedor Full Stack Júnior (React, Next.js, TypeScript, Node.js, Python)",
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

    header_contact = (
        f'Pelotas, RS, Brasil | Disponível para trabalho remoto | WhatsApp: '
        f'<link href="https://wa.me/5553991863766" color="{LINK_HEX}">+55 (53) 99186-3766</link><br/>'
        f'E-mail: <link href="mailto:geanlucadias12@gmail.com" color="{LINK_HEX}">geanlucadias12@gmail.com</link> | '
        f'Portfólio: <link href="https://www.geanluca.dev/" color="{LINK_HEX}">geanluca.dev</link><br/>'
        f'GitHub: <link href="https://github.com/zGeanx" color="{LINK_HEX}">github.com/zGeanx</link> | '
        f'LinkedIn: <link href="https://www.linkedin.com/in/gean-luca-a758b5215" color="{LINK_HEX}">linkedin.com/in/gean-luca-a758b5215</link>'
    )

    skills_lines = [
        "<b>Front-end:</b> React, Next.js, Vue.js, Vinext, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, shadcn/ui, Vite.",
        "<b>Back-end e APIs:</b> Node.js, Express, Hono, Python, Django, Django REST Framework, Flask, Java, APIs REST, JWT, Zod.",
        "<b>Bancos de dados:</b> SQL, PostgreSQL, MySQL, SQLite, Cloudflare D1, Supabase.",
        "<b>Ferramentas e deploy:</b> Git, GitHub, Docker, Cloudflare (Workers e Pages), Render.",
    ]

    projects = [
        (
            "Sistema de Folgas | Full Stack",
            [
                "Desenvolvi plataforma full stack para solicitação, acompanhamento e aprovação de folgas, estruturando portal público e painel administrativo autenticado por JWT.",
                "Construí a API REST com Python e Django REST Framework, centralizando regras de negócio, permissões e persistência em PostgreSQL no Supabase.",
            ],
            "<b>Tecnologias:</b> React, Vite, Python, Django, Django REST Framework, JWT, PostgreSQL, Supabase, Cloudflare Pages.",
            f'Demonstração: <link href="https://sistema-de-folgas.pages.dev/" color="{LINK_HEX}">sistema-de-folgas.pages.dev</link> | '
            f'Código: <link href="https://github.com/zGeanx/Sistema_De_Folgas" color="{LINK_HEX}">github.com/zGeanx/Sistema_De_Folgas</link>',
        ),
        (
            "Pulso TV &amp; API Pulso | Full Stack",
            [
                "Desenvolvi aplicação web de catálogo de canais e agenda de transmissões ao vivo com rotas de servidor em Cloudflare Workers e player integrado.",
                "Construí a API REST e o painel administrativo autenticado (JWT e validação com Zod) utilizando Hono, Node.js e Express, com persistência em Cloudflare D1 e MySQL.",
            ],
            "<b>Tecnologias:</b> React, TypeScript, Vinext, Vite, Tailwind CSS, Hono, Node.js, Express, JWT, Zod, SQL, Cloudflare D1, MySQL, Cloudflare Workers.",
            f'Demonstração: <link href="https://www.pulso-tv.online/" color="{LINK_HEX}">www.pulso-tv.online</link> | '
            f'API: <link href="https://api.pulso-tv.online/" color="{LINK_HEX}">api.pulso-tv.online</link> | '
            f'Código: <link href="https://github.com/zGeanx/pulso-tv" color="{LINK_HEX}">github.com/zGeanx/pulso-tv</link>',
        ),
        (
            "Books Library | Full Stack",
            [
                "Desenvolvi aplicação full stack para consulta, cadastro e gerenciamento de acervo bibliográfico com busca por título e autor.",
                "Construí a API REST em Python com Flask integrada à interface em Next.js e TypeScript, com persistência em SQLite e ambiente conteinerizado em Docker.",
            ],
            "<b>Tecnologias:</b> Next.js, TypeScript, Python, Flask, SQLite, Docker, Tailwind CSS, shadcn/ui.",
            f'Demonstração: <link href="https://books-library.geanluca.dev/" color="{LINK_HEX}">books-library.geanluca.dev</link> | '
            f'Código: <link href="https://github.com/zGeanx/Books-Library" color="{LINK_HEX}">github.com/zGeanx/Books-Library</link>',
        ),
    ]

    project_blocks = []
    for index, (title, bullets, tech_line, links_line) in enumerate(projects):
        title_style = first_project_title_style if index == 0 else project_title_style
        block = [Paragraph(title, title_style)]
        for item in bullets:
            block.append(Paragraph(item, bullet_style, bulletText="•"))
        block.append(Paragraph(tech_line, project_meta_style))
        block.append(Paragraph(links_line, project_links_style))
        project_blocks.append(KeepTogether(block))

    story = [
        Paragraph("GEAN LUCA", name_style),
        Paragraph(
            "Desenvolvedor Full Stack Júnior | React | Next.js | TypeScript | Node.js | Python",
            role_style,
        ),
        Paragraph(header_contact, contact_style),
        *section_heading("RESUMO PROFISSIONAL"),
        Paragraph(
            "Desenvolvedor Full Stack Júnior, cursando Análise e Desenvolvimento de Sistemas no Senac RS. "
            "Desenvolvo aplicações web de ponta a ponta, integrando interfaces responsivas em React, Next.js e "
            "TypeScript a APIs REST, autenticação e regras de negócio no back-end com Node.js, Express, Hono, "
            "Python (Django e Flask) e bancos de dados relacionais. Busco estágio ou posição júnior em "
            "desenvolvimento de software Full Stack.",
            body_style,
        ),
        *section_heading("COMPETÊNCIAS TÉCNICAS"),
        *[Paragraph(line, skill_style) for line in skills_lines],
        *section_heading("EXPERIÊNCIA PRÁTICA: PROJETOS PESSOAIS E ACADÊMICOS"),
        *project_blocks,
        *section_heading("FORMAÇÃO ACADÊMICA"),
        Paragraph(
            "<b>Tecnologia em Análise e Desenvolvimento de Sistemas</b> (curso superior) | Senac RS | Cursando",
            body_style,
        ),
        *section_heading("IDIOMAS"),
        Paragraph(
            "<b>Português:</b> nativo | <b>Inglês:</b> intermediário (leitura de documentação técnica)",
            body_style,
        ),
    ]

    document.build(story)


def load_font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
    preferred = Path("C:/Windows/Fonts/arialbd.ttf" if bold else "C:/Windows/Fonts/arial.ttf")
    return ImageFont.truetype(str(preferred), size=size)


def build_og_image() -> None:
    width, height = 1200, 630
    image = Image.new("RGB", (width, height), "#081211")
    pixels = image.load()
    glow_center = (865, 205)
    for y in range(height):
        for x in range(width):
            distance = math.dist((x, y), glow_center)
            strength = max(0.0, 1.0 - distance / 620.0) ** 2
            pixels[x, y] = (
                8 + int(7 * strength),
                18 + int(34 * strength),
                17 + int(29 * strength),
            )

    draw = ImageDraw.Draw(image)
    draw.rectangle((0, 0, width - 1, height - 1), outline="#233D38", width=2)

    square = Image.new("RGBA", (500, 500), (0, 0, 0, 0))
    square_draw = ImageDraw.Draw(square)
    square_draw.rectangle((28, 28, 472, 472), outline=(56, 143, 122, 105), width=2)
    square = square.rotate(12, resample=Image.Resampling.BICUBIC, expand=True)
    image.paste(square, (785, -175), square)
    draw = ImageDraw.Draw(image)

    title_font = load_font(78, bold=True)
    role_font = load_font(30)
    body_font = load_font(24)
    mono_like = load_font(18)
    initials_font = load_font(98, bold=True)

    draw.text((72, 112), "Gean Luca", font=title_font, fill="#F2F7F5")
    draw.text((76, 214), "Desenvolvedor Full Stack", font=role_font, fill="#4CC6A6")
    draw.text(
        (76, 286),
        "Aplicações web de ponta a ponta - React, TypeScript, APIs e dados.",
        font=body_font,
        fill="#B5C7C2",
    )
    draw.text(
        (76, 438),
        "React  |  TypeScript  |  Node.js  |  Python  |  PostgreSQL  |  Cloudflare",
        font=mono_like,
        fill="#89A09A",
    )
    draw.text((76, 530), "geanluca.dev", font=mono_like, fill="#F2F7F5")

    draw.rectangle((910, 188, 1110, 388), outline="#4CC6A6", width=3)
    initials_box = draw.textbbox((0, 0), "GL", font=initials_font)
    initials_width = initials_box[2] - initials_box[0]
    initials_height = initials_box[3] - initials_box[1]
    draw.text(
        (1010 - initials_width / 2, 288 - initials_height / 2 - initials_box[1]),
        "GL",
        font=initials_font,
        fill="#F2F7F5",
    )

    image.save(OG_OUTPUT, format="PNG", optimize=True)


if __name__ == "__main__":
    build_resume()
    build_og_image()
    print(PUBLIC_PDF)
    print(OG_OUTPUT)
