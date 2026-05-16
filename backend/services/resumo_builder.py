def build_resumo(dados):

    quantidade_vinculos = len(dados["vinculos"])

    quantidade_indicadores = len(dados["indicadores"])

    return {

        "quantidade_vinculos": quantidade_vinculos,

        "quantidade_indicadores": quantidade_indicadores,

        "possui_indicadores": quantidade_indicadores > 0
    }