from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from services.analise_builder import build_analise

from services.pdf_reader import extrair_texto_pdf
from services.cnis_parser import parse_cnis
from services.timeline_builder import build_timeline
from services.resumo_builder import build_resumo
app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Backend funcionando"}


@app.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):
    print(f"--- NUEVO PROCESAMIENTO: {file.filename} ---")
    
    pdf_bytes = await file.read()
    texto = extrair_texto_pdf(pdf_bytes)
    
    dados = parse_cnis(texto)
    # DIAGNÓSTICO 1: ¿Vio los vínculos en el PDF?
    print(f"Vínculos encontrados en parser: {len(dados.get('vinculos', []))}")

    timeline = build_timeline(dados)
    # DIAGNÓSTICO 2: ¿La timeline generó eventos?
    print(f"Eventos creados en timeline: {len(timeline)}")
    print(f"Contenido de timeline: {timeline}") # Esto nos dirá si tiene el formato correcto

    resumo = build_resumo(dados)

    analise = build_analise(dados)

    return {
        "dados_pessoais": dados["dados_pessoais"],
        "vinculos": dados["vinculos"],
        "indicadores": dados["indicadores"],
        "timeline": timeline,
        "resumo": resumo,
        "analise": analise
    }