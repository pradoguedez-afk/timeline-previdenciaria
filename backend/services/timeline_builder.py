from datetime import datetime

def build_timeline(dados):

    eventos = []

    for vinculo in dados["vinculos"]:

        eventos.append({
            "data": vinculo["inicio"],
            "titulo": "Início de vínculo",
            "descricao": vinculo["empresa"]
        })

        if vinculo["fim"] != "Atual":

            eventos.append({
                "data": vinculo["fim"],
                "titulo": "Fim de vínculo",
                "descricao": vinculo["empresa"]
            })

    eventos.sort(
        key=lambda x: datetime.strptime(
            x["data"],
            "%m/%Y"
        )
    )

    return eventos 