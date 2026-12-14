import os
import sys
import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import parse_xml
from docx.oxml.ns import nsdecls, qn

TEMPLATE_PATH = r"k:\IBM\HPTU-ASIST_Report_Professional (1) (2).docx"
OUTPUT_DIR = r"k:\IBM\CareerPilot_AI_Project_Report"
os.makedirs(OUTPUT_DIR, exist_ok=True)
DOCX_PATH = os.path.join(OUTPUT_DIR, "CareerPilot_AI_Internship_Report.docx")
PDF_PATH = os.path.join(OUTPUT_DIR, "CareerPilot_AI_Internship_Report.pdf")

LOGO_PATH = r"k:\IBM\template_extracted_images\image_0.jpeg"
FIG_DIR = r"k:\IBM\report_figures"

def set_cell_background(cell, fill_hex):
    tcPr = cell._tc.get_or_add_tcPr()
    tcPr.append(parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>'))

def set_cell_margins(cell, top=60, bottom=60, left=90, right=90):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = parse_xml(f'<w:tcMar {nsdecls("w")}><w:top w:w="{top}" w:type="dxa"/><w:bottom w:w="{bottom}" w:type="dxa"/><w:left w:w="{left}" w:type="dxa"/><w:right w:w="{right}" w:type="dxa"/></w:tcMar>')
    tcPr.append(tcMar)

def set_table_borders(table, color="B0BEC5", sz="4", val="single"):
    tblPr = table._tbl.tblPr
    borders = parse_xml(f'<w:tblBorders {nsdecls("w")}><w:top w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/><w:left w:val="none"/><w:bottom w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/><w:right w:val="none"/><w:insideH w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/><w:insideV w:val="none"/></w:tblBorders>')
    tblPr.append(borders)

def set_run_font(run, font_name, size_pt=None, bold=None, italic=None, color_rgb=None):
    """Apply font family consistently across ASCII, high-ANSI, and complex script slots."""
    run.font.name = font_name
    rPr = run._r.get_or_add_rPr()
    rFonts = rPr.find(qn('w:rFonts'))
    if rFonts is None:
        rFonts = parse_xml(f'<w:rFonts {nsdecls("w")} w:ascii="{font_name}" w:hAnsi="{font_name}" w:cs="{font_name}"/>')
        rPr.insert(0, rFonts)
    else:
        rFonts.set(qn('w:ascii'), font_name)
        rFonts.set(qn('w:hAnsi'), font_name)
        rFonts.set(qn('w:cs'), font_name)
    if size_pt is not None:
        run.font.size = Pt(size_pt)
    if bold is not None:
        run.font.bold = bold
    if italic is not None:
        run.font.italic = italic
    if color_rgb is not None:
        run.font.color.rgb = color_rgb

def style_paragraph(p, space_before=0, space_after=4, line_spacing=1.15, align=WD_ALIGN_PARAGRAPH.JUSTIFY):
    p.alignment = align
    pPr = p._p.get_or_add_pPr()
    spPr = parse_xml(f'<w:spacing {nsdecls("w")} w:before="{int(space_before*20)}" w:after="{int(space_after*20)}" w:line="{int(line_spacing*240)}" w:lineRule="auto"/>')
    pPr.append(spPr)

class ReportBuilder:
    def __init__(self, doc, p_sec0_break, p_sec1_break, final_sectPr):
        self.doc = doc
        self.p_sec0_break = p_sec0_break
        self.p_sec1_break = p_sec1_break
        self.final_sectPr = final_sectPr

    def add_p(self, text="", style='Normal', space_before=0, space_after=4, line_spacing=1.15, align=WD_ALIGN_PARAGRAPH.JUSTIFY, section=2, bold_prefix="", italic_note="", font_size=11, font_name="Times New Roman"):
        p = self.doc.add_paragraph(style=style)
        style_paragraph(p, space_before=space_before, space_after=space_after, line_spacing=line_spacing, align=align)
        if bold_prefix:
            rb = p.add_run(bold_prefix)
            set_run_font(rb, font_name, font_size, bold=True, color_rgb=RGBColor(0x1A, 0x1A, 0x1A))
        if text:
            r = p.add_run(text)
            set_run_font(r, font_name, font_size, color_rgb=RGBColor(0x22, 0x22, 0x22))
        if italic_note:
            ri = p.add_run(italic_note)
            set_run_font(ri, font_name, font_size - 0.5, italic=True, color_rgb=RGBColor(0x55, 0x55, 0x55))
        self._insert_to_section(p._p, section)
        return p

    def add_h1(self, text, section=2, space_before=8, space_after=4, font_size=15, font_name="Times New Roman"):
        p = self.doc.add_paragraph()
        style_paragraph(p, space_before=space_before, space_after=space_after, line_spacing=1.0, align=WD_ALIGN_PARAGRAPH.LEFT)
        p._p.get_or_add_pPr().append(parse_xml(f'<w:keepNext {nsdecls("w")}/>'))
        run = p.add_run(text)
        set_run_font(run, font_name, font_size, bold=True, color_rgb=RGBColor(0x1A, 0x3A, 0x5C))
        self._insert_to_section(p._p, section)
        return p

    def add_h2(self, text, section=2, space_before=6, space_after=3, font_size=12.5, font_name="Times New Roman"):
        p = self.doc.add_paragraph()
        style_paragraph(p, space_before=space_before, space_after=space_after, line_spacing=1.0, align=WD_ALIGN_PARAGRAPH.LEFT)
        p._p.get_or_add_pPr().append(parse_xml(f'<w:keepNext {nsdecls("w")}/>'))
        run = p.add_run(text)
        set_run_font(run, font_name, font_size, bold=True, color_rgb=RGBColor(0x2E, 0x40, 0x57))
        self._insert_to_section(p._p, section)
        return p

    def add_h3(self, text, section=2, space_before=4, space_after=2, font_size=11):
        p = self.doc.add_paragraph()
        style_paragraph(p, space_before=space_before, space_after=space_after, line_spacing=1.0, align=WD_ALIGN_PARAGRAPH.LEFT)
        p._p.get_or_add_pPr().append(parse_xml(f'<w:keepNext {nsdecls("w")}/>'))
        run = p.add_run(text)
        run.font.name = "Times New Roman"
        run.font.size = Pt(font_size)
        run.font.bold = True
        run.font.color.rgb = RGBColor(0x2E, 0x40, 0x57)
        self._insert_to_section(p._p, section)
        return p

    def add_bullet(self, title, desc, section=2, space_after=3, font_size=10.5, line_spacing=1.12):
        p = self.doc.add_paragraph(style='List Paragraph')
        style_paragraph(p, space_before=0, space_after=space_after, line_spacing=line_spacing, align=WD_ALIGN_PARAGRAPH.JUSTIFY)
        pPr = p._p.get_or_add_pPr()
        pPr.append(parse_xml(f'<w:numPr {nsdecls("w")}><w:ilvl w:val="0"/><w:numId w:val="1"/></w:numPr>'))
        if title:
            rt = p.add_run(title + ": ")
            rt.font.name = "Times New Roman"
            rt.font.size = Pt(font_size)
            rt.font.bold = True
            rt.font.color.rgb = RGBColor(0x1A, 0x3A, 0x5C)
        rd = p.add_run(desc)
        rd.font.name = "Times New Roman"
        rd.font.size = Pt(font_size)
        rd.font.color.rgb = RGBColor(0x22, 0x22, 0x22)
        self._insert_to_section(p._p, section)
        return p

    def add_callout(self, text, title="KEY ARCHITECTURAL HIGHLIGHT", section=2, space_after=4):
        tbl = self.doc.add_table(rows=1, cols=1)
        tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
        tbl.autofit = False
        tbl.columns[0].width = Inches(6.3)
        cell = tbl.cell(0, 0)
        set_cell_background(cell, "F0F4F8")
        set_cell_margins(cell, top=70, bottom=70, left=120, right=120)
        
        tcPr = cell._tc.get_or_add_tcPr()
        tcPr.append(parse_xml(f'<w:tcBorders {nsdecls("w")}><w:left w:val="single" w:sz="20" w:space="0" w:color="0F62FE"/><w:top w:val="none"/><w:right w:val="none"/><w:bottom w:val="none"/></w:tcBorders>'))
        
        p = cell.paragraphs[0]
        style_paragraph(p, space_before=0, space_after=0, line_spacing=1.1, align=WD_ALIGN_PARAGRAPH.LEFT)
        rt = p.add_run(f"[{title}] ")
        rt.font.name = "Times New Roman"
        rt.font.size = Pt(9.5)
        rt.font.bold = True
        rt.font.color.rgb = RGBColor(0x0F, 0x62, 0xFE)
        
        rb = p.add_run(text)
        rb.font.name = "Times New Roman"
        rb.font.size = Pt(9.5)
        rb.font.italic = True
        rb.font.color.rgb = RGBColor(0x2E, 0x40, 0x57)
        
        self._insert_to_section(tbl._tbl, section)
        p_sp = self.doc.add_paragraph()
        style_paragraph(p_sp, space_before=0, space_after=space_after)
        self._insert_to_section(p_sp._p, section)

    def add_fig(self, img_path, caption_text, width=Inches(4.8), section=2, space_before=3, space_after=4):
        if os.path.exists(img_path):
            p_img = self.doc.add_paragraph()
            style_paragraph(p_img, space_before=space_before, space_after=2, line_spacing=1.0, align=WD_ALIGN_PARAGRAPH.CENTER)
            p_img._p.get_or_add_pPr().append(parse_xml(f'<w:keepNext {nsdecls("w")}/>'))
            run_img = p_img.add_run()
            run_img.add_picture(img_path, width=width)
            self._insert_to_section(p_img._p, section)
            
            p_cap = self.doc.add_paragraph()
            style_paragraph(p_cap, space_before=1.5, space_after=space_after, line_spacing=1.05, align=WD_ALIGN_PARAGRAPH.CENTER)
            run_cap = p_cap.add_run(caption_text)
            run_cap.font.name = "Times New Roman"
            run_cap.font.size = Pt(9.5)
            run_cap.font.bold = True
            run_cap.font.color.rgb = RGBColor(0x33, 0x33, 0x33)
            self._insert_to_section(p_cap._p, section)

    def add_certificate_pair(self, left_img, left_cap, right_img, right_cap, img_height=Inches(3.70), section=1):
        """Render two internship certificates side by side with equal height and proportional column widths."""
        tbl = self.doc.add_table(rows=2, cols=2)
        tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
        tbl.autofit = False
        set_table_borders(tbl, color="CBD5E1", sz="6")

        col_w = [Inches(2.95), Inches(3.45)]
        items = [(left_img, left_cap), (right_img, right_cap)]

        tr0 = tbl.rows[0]._tr.get_or_add_trPr()
        tr0.append(parse_xml(f'<w:cantSplit {nsdecls("w")}/>'))
        tr1 = tbl.rows[1]._tr.get_or_add_trPr()
        tr1.append(parse_xml(f'<w:cantSplit {nsdecls("w")}/>'))

        for c_idx, (img_path, cap_text) in enumerate(items):
            # Image cell
            c_img = tbl.rows[0].cells[c_idx]
            c_img.width = col_w[c_idx]
            c_img.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
            set_cell_background(c_img, "F8FAFC")
            set_cell_margins(c_img, top=80, bottom=60, left=70, right=70)
            p_i = c_img.paragraphs[0]
            style_paragraph(p_i, space_before=0, space_after=0, line_spacing=1.0, align=WD_ALIGN_PARAGRAPH.CENTER)
            if os.path.exists(img_path):
                p_i.add_run().add_picture(img_path, height=img_height)

            # Caption cell
            c_cap = tbl.rows[1].cells[c_idx]
            c_cap.width = col_w[c_idx]
            c_cap.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
            set_cell_background(c_cap, "F0F4F8")
            set_cell_margins(c_cap, top=60, bottom=60, left=70, right=70)
            p_c = c_cap.paragraphs[0]
            style_paragraph(p_c, space_before=0, space_after=0, line_spacing=1.1, align=WD_ALIGN_PARAGRAPH.CENTER)
            lines = cap_text.split("\n", 1)
            r_t = p_c.add_run(lines[0])
            r_t.font.name = "Times New Roman"
            r_t.font.size = Pt(9.5)
            r_t.font.bold = True
            r_t.font.color.rgb = RGBColor(0x1A, 0x3A, 0x5C)
            if len(lines) > 1:
                r_s = p_c.add_run("\n" + lines[1])
                r_s.font.name = "Times New Roman"
                r_s.font.size = Pt(8.5)
                r_s.font.italic = True
                r_s.font.color.rgb = RGBColor(0x33, 0x41, 0x55)

        self._insert_to_section(tbl._tbl, section)
        p_sp = self.doc.add_paragraph()
        style_paragraph(p_sp, space_before=0, space_after=4)
        self._insert_to_section(p_sp._p, section)

    def add_equation(self, label, desc, formula, note="", section=2, space_after=4, font_size=10):
        """Render a structured equation block without justify-stretch artifacts on newlines."""
        self.add_p(desc, bold_prefix=label + " ", section=section, space_after=2, line_spacing=1.15, font_size=font_size)
        p_eq = self.doc.add_paragraph()
        style_paragraph(p_eq, space_before=2.5, space_after=2.5 if note else space_after, line_spacing=1.1, align=WD_ALIGN_PARAGRAPH.CENTER)
        p_eq._p.get_or_add_pPr().append(parse_xml(f'<w:shd {nsdecls("w")} w:fill="F4F7FA"/>'))
        r_eq = p_eq.add_run(formula)
        r_eq.font.name = "Times New Roman"
        r_eq.font.size = Pt(font_size)
        r_eq.font.bold = True
        r_eq.font.italic = True
        r_eq.font.color.rgb = RGBColor(0x1A, 0x3A, 0x5C)
        self._insert_to_section(p_eq._p, section)
        if note:
            self.add_p(note, section=section, space_after=space_after, line_spacing=1.15, font_size=font_size)

    def add_table_data(self, headers, data, col_widths=None, caption_text="", section=2, font_size=8.5, hdr_size=9.0, cell_top=50, cell_bottom=50, space_after=3):
        if caption_text:
            p_cap = self.doc.add_paragraph()
            style_paragraph(p_cap, space_before=4, space_after=2, line_spacing=1.05, align=WD_ALIGN_PARAGRAPH.CENTER)
            p_cap._p.get_or_add_pPr().append(parse_xml(f'<w:keepNext {nsdecls("w")}/>'))
            run_cap = p_cap.add_run(caption_text)
            run_cap.font.name = "Times New Roman"
            run_cap.font.size = Pt(9.5)
            run_cap.font.bold = True
            run_cap.font.color.rgb = RGBColor(0x1A, 0x3A, 0x5C)
            self._insert_to_section(p_cap._p, section)

        tbl = self.doc.add_table(rows=len(data) + 1, cols=len(headers))
        tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
        tbl.autofit = False
        set_table_borders(tbl, color="B0BEC5", sz="4")

        # Header Row
        hdr_row = tbl.rows[0]
        hdr_trPr = hdr_row._tr.get_or_add_trPr()
        hdr_trPr.append(parse_xml(f'<w:tblHeader {nsdecls("w")}/>'))
        hdr_trPr.append(parse_xml(f'<w:cantSplit {nsdecls("w")}/>'))
        
        for c_idx, h_text in enumerate(headers):
            cell = hdr_row.cells[c_idx]
            cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
            set_cell_background(cell, "1A3A5C")
            set_cell_margins(cell, top=cell_top + 10, bottom=cell_bottom + 10, left=80, right=80)
            if col_widths and c_idx < len(col_widths):
                cell.width = col_widths[c_idx]
            p = cell.paragraphs[0]
            style_paragraph(p, space_before=0, space_after=0, line_spacing=1.0, align=WD_ALIGN_PARAGRAPH.CENTER)
            run = p.add_run(h_text)
            run.font.name = "Times New Roman"
            run.font.size = Pt(hdr_size)
            run.font.bold = True
            run.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)

        # Pre-compute uniform per-column alignment (avoids mixed center/left rows in the same column)
        col_aligns = []
        for c_idx in range(len(headers)):
            col_vals = [str(r[c_idx]) if c_idx < len(r) else "" for r in data]
            max_len = max((len(v) for v in col_vals), default=0)
            has_route = any(v.startswith('/') for v in col_vals)
            col_aligns.append(WD_ALIGN_PARAGRAPH.CENTER if (max_len <= 14 and not has_route) else WD_ALIGN_PARAGRAPH.LEFT)

        # Data Rows
        for r_idx, row_data in enumerate(data):
            row = tbl.rows[r_idx + 1]
            row_trPr = row._tr.get_or_add_trPr()
            row_trPr.append(parse_xml(f'<w:cantSplit {nsdecls("w")}/>'))
            bg_color = "F9FBFD" if r_idx % 2 == 1 else "FFFFFF"
            for c_idx, val in enumerate(row_data):
                cell = row.cells[c_idx]
                cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
                set_cell_background(cell, bg_color)
                set_cell_margins(cell, top=cell_top, bottom=cell_bottom, left=80, right=80)
                if col_widths and c_idx < len(col_widths):
                    cell.width = col_widths[c_idx]
                p = cell.paragraphs[0]
                s_val = str(val)
                cell_align = col_aligns[c_idx] if c_idx < len(col_aligns) else WD_ALIGN_PARAGRAPH.LEFT
                style_paragraph(p, space_before=0, space_after=0, line_spacing=1.08, align=cell_align)
                run = p.add_run(s_val)
                run.font.name = "Times New Roman"
                run.font.size = Pt(font_size)
                run.font.color.rgb = RGBColor(0x22, 0x22, 0x22)

        self._insert_to_section(tbl._tbl, section)
        p_sp = self.doc.add_paragraph()
        style_paragraph(p_sp, space_before=0, space_after=space_after)
        self._insert_to_section(p_sp._p, section)

    def add_page_break(self, section=2):
        p = self.doc.add_paragraph()
        style_paragraph(p, space_before=0, space_after=0)
        pPr = p._p.get_or_add_pPr()
        pPr.append(parse_xml(f'<w:pageBreakBefore {nsdecls("w")}/>'))
        self._insert_to_section(p._p, section)

    def _insert_to_section(self, element, section):
        if section == 0:
            self.p_sec0_break.addprevious(element)
        elif section == 1:
            self.p_sec1_break.addprevious(element)
        else:
            self.final_sectPr.addprevious(element)

print("ReportBuilder class updated for professional page-filling formatting!")
