import os
import sys
import win32com.client
import fitz # PyMuPDF

DOCX_PATH = os.path.abspath(r"k:\IBM\CareerPilot_AI_Project_Report\CareerPilot_AI_Internship_Report.docx")
PDF_PATH = os.path.abspath(r"k:\IBM\CareerPilot_AI_Project_Report\CareerPilot_AI_Internship_Report.pdf")

print(f"Opening Word to convert:\n{DOCX_PATH}\n-> {PDF_PATH}")
word = win32com.client.Dispatch("Word.Application")
word.Visible = False

try:
    doc = word.Documents.Open(DOCX_PATH)
    
    # Update fields (page numbers, TOC references)
    print("Updating fields...")
    try:
        doc.Fields.Update()
    except Exception as e:
        print(f"Field update warning: {e}")
        
    print("Exporting Print-Optimized PDF...")
    doc.ExportAsFixedFormat(
        OutputFileName=PDF_PATH,
        ExportFormat=17,          # wdExportFormatPDF
        OpenAfterExport=False,
        OptimizeFor=0,            # wdExportOptimizeForPrint (high-res graphics & vector precision)
        BitmapMissingFonts=True,
        UseISO19005_1=False
    )
    doc.Close(False)
    print("Document closed.")
finally:
    word.Quit()
    print("Word application terminated.")

if os.path.exists(PDF_PATH):
    size_mb = os.path.getsize(PDF_PATH) / (1024 * 1024)
    print(f"PDF created successfully! Size: {size_mb:.2f} MB")
    
    # Inspect PDF with PyMuPDF
    pdf_doc = fitz.open(PDF_PATH)
    print(f"Total Pages in Generated PDF: {len(pdf_doc)}")
    for i in range(min(5, len(pdf_doc))):
        page = pdf_doc[i]
        print(f"Page {i+1} rect: {page.rect}, text preview: {repr(page.get_text()[:80])}")
    pdf_doc.close()
else:
    print("ERROR: PDF was not generated!")
