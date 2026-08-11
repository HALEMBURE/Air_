from pypdf import PdfReader
path = r'AI-Based Environmental Pollution Forecasting System for Personalized Health Alerts and Smart Route Planning.docx.pdf'
reader = PdfReader(path)
print('pages', len(reader.pages))
for i, page in enumerate(reader.pages[:12], 1):
    text = page.extract_text() or ''
    print(f'--- PAGE {i} ---')
    print(text[:5000])
    print()
