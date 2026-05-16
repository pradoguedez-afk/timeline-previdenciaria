# Timeline Previdenciária

Sistema inteligente para análise de CNIS utilizando FastAPI + Next.js.

## Visão Geral

A aplicação permite:

- Upload de arquivos CNIS em PDF
- Extração automática de dados previdenciários
- Construção de timeline contributiva
- Geração de resumo previdenciário
- Análise textual automática
- Exportação de resumo em PDF

---

# Tecnologias

## Backend
- FastAPI
- Python
- PyMuPDF

## Frontend
- Next.js
- React
- TailwindCSS
- Framer Motion

---

# Funcionalidades

## Upload Inteligente
O sistema realiza upload de arquivos CNIS em PDF e processa automaticamente as informações.

## Extração de Dados
São identificados:
- CPF
- NIT
- vínculos
- indicadores previdenciários
- períodos contributivos

## Timeline Previdenciária
Os vínculos são organizados cronologicamente em uma timeline visual.

## Análise Previdenciária
O sistema gera:
- tempo contributivo estimado
- quantidade de vínculos
- empresas identificadas
- vínculo ativo
- análise humana automática

## Exportação PDF
O resumo previdenciário pode ser exportado em PDF.

---

# Estrutura do Projeto

```bash
timeline-previdenciaria/
│
├── backend/
│   ├── services/
│   ├── main.py
│   └── requirements.txt
│
├── frontend/
│   ├── app/
│   ├── package.json
│   └── ...
│
└── README.md
```

---

# Como Executar

## Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn main:app --reload
```

Backend:
```txt
http://127.0.0.1:8000
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend:
```txt
http://localhost:3000
```

---

# Status do Projeto

## V1 Finalizada

Funcionalidades implementadas:
- Upload CNIS
- Parser PDF
- Timeline
- Resumo previdenciário
- Análise automática
- Exportação PDF

---

# Próximas Versões

## V2
- cálculo previdenciário avançado
- detecção de sobreposição
- carência
- regras INSS
- dashboard analítico

## V3
- IA jurídica
- OCR avançado
- análise documental inteligente
- geração automática de parecer

---

# Autor

Projeto desenvolvido por Guedez.