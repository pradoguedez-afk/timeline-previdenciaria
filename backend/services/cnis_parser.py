import re

from services.regex_patterns import (
    CPF_PATTERN,
    NIT_PATTERN,
    INDICADORES_PATTERN
)

def parse_cnis(texto):

    print("--- INICIO TEXTO CRUDO RECIBIDO ---")
    print(texto[:1000])
    print("--- FIN TEXTO CRUDO ---")

    cpf = re.search(CPF_PATTERN, texto)
    nit = re.search(NIT_PATTERN, texto)

    indicadores = re.findall(INDICADORES_PATTERN, texto)

    vinculos = []

    linhas = texto.splitlines()

    linhas = [l.strip() for l in linhas if l.strip()]

    print("LINHAS DETECTADAS:")
    print(linhas)

    for i in range(len(linhas) - 3):

        empresa = linhas[i]
        cargo = linhas[i + 1]
        inicio = linhas[i + 2]
        fim = linhas[i + 3]

        # Detecta fecha tipo 05/2018
        if re.match(r"\d{2}/\d{4}", inicio):

            # Detecta fecha final o "Atual"
            if re.match(r"\d{2}/\d{4}|Atual", fim):

                vinculo = {
                    "tipo": "Vínculo",
                    "empresa": empresa,
                    "cargo": cargo,
                    "inicio": inicio,
                    "fim": fim
                }

                vinculos.append(vinculo)

    print("VÍNCULOS ENCONTRADOS:")
    print(vinculos)

    return {
        "dados_pessoais": {
            "cpf": cpf.group() if cpf else "No encontrado",
            "nit": nit.group() if nit else "No encontrado",
        },
        "vinculos": vinculos,
        "indicadores": list(set(indicadores))
    }