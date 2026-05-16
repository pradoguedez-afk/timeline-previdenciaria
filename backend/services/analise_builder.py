from datetime import datetime


def calcular_meses(inicio, fim):

    inicio_dt = datetime.strptime(inicio, "%m/%Y")

    if fim == "Atual":
        fim_dt = datetime.now()
    else:
        fim_dt = datetime.strptime(fim, "%m/%Y")

    return (
        (fim_dt.year - inicio_dt.year) * 12
        + (fim_dt.month - inicio_dt.month)
    )


def formatar_tempo(total_meses):

    anos = total_meses // 12
    meses = total_meses % 12

    return f"{anos} anos e {meses} meses"


def build_analise(dados):

    vinculos = dados["vinculos"]

    indicadores = dados["indicadores"]

    total_meses = 0

    possui_vinculo_ativo = False

    empresas = []

    for vinculo in vinculos:

        meses = calcular_meses(
            vinculo["inicio"],
            vinculo["fim"]
        )

        total_meses += meses

        empresas.append(vinculo["empresa"])

        if vinculo["fim"] == "Atual":
            possui_vinculo_ativo = True

    tempo_total = formatar_tempo(total_meses)

    quantidade_vinculos = len(vinculos)

    quantidade_empresas = len(set(empresas))

    texto = f"""
O segurado possui aproximadamente {tempo_total} de tempo contributivo identificado no CNIS.

Foram encontrados {quantidade_vinculos} vínculos empregatícios registrados.

"""

    if possui_vinculo_ativo:

        texto += """
Atualmente existe vínculo ativo em aberto, indicando atividade profissional em andamento.

"""

    if len(indicadores) > 0:

        texto += f"""
Foram identificados {len(indicadores)} indicadores previdenciários que podem exigir análise complementar.

"""

    else:

        texto += """
Não foram identificados indicadores previdenciários relevantes no documento analisado.

"""

    return {
        "tempo_total": tempo_total,
        "quantidade_vinculos": quantidade_vinculos,
        "quantidade_empresas": quantidade_empresas,
        "possui_vinculo_ativo": possui_vinculo_ativo,
        "analise_humana": texto.strip()
    }