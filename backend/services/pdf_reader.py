import fitz

def extrair_texto_pdf(pdf_bytes):

    doc = fitz.open(stream=pdf_bytes, filetype="pdf")

    texto = ""

    for pagina in doc:
        texto += pagina.get_text()

    return texto