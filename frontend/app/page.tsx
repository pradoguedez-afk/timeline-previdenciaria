"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import jsPDF from "jspdf";

export default function Home() {

  const inputRef = useRef<HTMLInputElement>(null);

  const [status, setStatus] = useState("Aguardando documento");

  const [resultado, setResultado] = useState<any>(null);

  const [loading, setLoading] = useState(false);

  async function enviarPDF(event: any) {

    try {

      const archivo = event.target.files[0];

      if (!archivo) return;

      setLoading(true);

      setStatus("Analisando CNIS");

      const formData = new FormData();

      formData.append("file", archivo);

      const response = await fetch(
        "http://127.0.0.1:8000/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      console.log(JSON.stringify(data, null, 2));

      console.log("RESPUESTA BACKEND:");
      console.log(data);

      setResultado(data);

      setStatus("Análise concluída");

    } finally {

      setLoading(false);

    }
  }
  function exportarResumoPDF() {

  if (!resultado) return;

  const doc = new jsPDF();

  doc.setFontSize(22);

  doc.text("Resumo Previdenciário", 20, 20);

  doc.setFontSize(12);

  doc.text(
    `CPF: ${resultado.dados_pessoais?.cpf || "Não encontrado"}`,
    20,
    40
  );

  doc.text(
    `NIT: ${resultado.dados_pessoais?.nit || "Não encontrado"}`,
    20,
    50
  );

  doc.text(
    `Tempo contributivo: ${resultado.analise?.tempo_total || "Não informado"}`,
    20,
    70
  );

  doc.text(
    `Quantidade de vínculos: ${resultado.analise?.quantidade_vinculos || 0}`,
    20,
    80
  );

  doc.text(
    `Quantidade de empresas: ${resultado.analise?.quantidade_empresas || 0}`,
    20,
    90
  );

  doc.text(
    `Vínculo ativo: ${
      resultado.analise?.possui_vinculo_ativo
        ? "Sim"
        : "Não"
    }`,
    20,
    100
  );

  doc.setFontSize(16);

  doc.text("Análise Humana", 20, 125);

  doc.setFontSize(12);

  const texto = doc.splitTextToSize(
    resultado.analise?.analise_humana || "",
    170
  );

  doc.text(texto, 20, 140);

  doc.save("resumo_previdenciario.pdf");
}

  return (

    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#020817] text-white">

      {/* Background */}
      <div className="absolute inset-0 z-0">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(30,58,138,0.2)_0%,transparent_70%)]" />

        <div className="absolute top-1/4 left-1/3 w-1 h-1 bg-white rounded-full opacity-20 blur-[1px]" />

        <div className="absolute bottom-1/3 right-1/4 w-1 h-1 bg-white rounded-full opacity-30 blur-[1px]" />

      </div>

      {/* Header */}
      <header className="relative z-10 text-center mb-16">

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-light tracking-tight mb-4"
        >
          Timeline Previdenciária
        </motion.h1>

        <p className="text-blue-400/60 tracking-[0.4em] text-xs md:text-sm font-medium uppercase">
          Análise Inteligente de CNIS
        </p>

        <div className="w-12 h-[2px] bg-blue-500/50 mx-auto mt-6 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />

      </header>

      {/* Upload Sphere */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        onClick={() => inputRef.current?.click()}
        className="relative z-10 cursor-pointer group"
      >

        <div className="absolute inset-[-40px] rounded-full border border-blue-500/5" />

        <div className="absolute inset-[-80px] rounded-full border border-blue-500/5" />

        <div
          className="relative w-[380px] h-[380px] rounded-full border border-blue-400/30 
          backdrop-blur-sm shadow-[0_0_60px_rgba(30,64,175,0.4)]
          flex flex-col items-center justify-center overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at center, rgba(15, 23, 42, 0.8) 0%, rgba(2, 6, 23, 0.95) 100%)",
          }}
        >

          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-1 bg-white/40 blur-md rounded-full" />

          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-1 bg-blue-400/20 blur-md rounded-full" />

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.1),transparent_50%)]" />

          <div className="mb-6 opacity-80 group-hover:opacity-100 transition-opacity">

            <svg
              width="45"
              height="55"
              viewBox="0 0 24 24"
              fill="none"
              className="text-blue-400"
            >

              <path
                d="M14 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8L14 2Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />

              <path
                d="M14 2V8H20"
                stroke="currentColor"
                strokeWidth="1.5"
              />

              <text
                x="7"
                y="17"
                fontSize="5"
                fontWeight="bold"
                fill="currentColor"
                className="font-sans"
              >
                PDF
              </text>

            </svg>

          </div>

          <h2 className="text-2xl font-light text-white/90 text-center px-10 leading-tight">
            Arraste ou escolha <br /> seu arquivo CNIS
          </h2>

          <div className="w-10 h-[1px] bg-white/20 my-6" />

          <p className="text-[10px] tracking-[0.3em] text-blue-300/50 uppercase">
            PDF • até 10MB
          </p>

        </div>

      </motion.div>

      {/* Input */}
      <input
        ref={inputRef}
        type="file"
        accept=".pdf"
        onChange={enviarPDF}
        className="hidden"
      />

      {/* Status */}
      <div className="relative z-10 mt-16 flex items-center gap-4">

        <div className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,1)]" />

        <p className="text-lg font-light text-white/80 tracking-wide">
          {status}
        </p>

        <div className="flex gap-1.5 ml-2">

          {[0, 1, 2].map((i) => (

            <motion.div
              key={i}
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.2,
              }}
              className="w-1.5 h-1.5 rounded-full bg-blue-400"
            />

          ))}

        </div>

      </div>

      {/* Resultado */}
      {resultado && (

        <div className="relative z-10 mt-10 w-full max-w-3xl bg-white/5 border border-blue-500/20 rounded-3xl p-8 backdrop-blur-md">

          <h3 className="text-2xl mb-6 text-blue-300">
            Resultado da análise
          </h3>

          <div className="space-y-4 text-sm text-white/80">

            <div>
              <strong>CPF:</strong>{" "}
              {resultado.dados_pessoais?.cpf || "Não encontrado"}
            </div>

            <div>
              <strong>NIT:</strong>{" "}
              {resultado.dados_pessoais?.nit || "Não encontrado"}
            </div>

            <div>
              <strong>Quantidade de vínculos:</strong>{" "}
              {resultado.resumo?.quantidade_vinculos}
            </div>

            <div>
              <strong>Indicadores:</strong>{" "}
              {resultado.indicadores?.length > 0
                ? resultado.indicadores.join(", ")
                : "Nenhum"}
            </div>

          </div>

          {/* Timeline */}
          <div className="mt-8">

            <h4 className="text-xl mb-4 text-blue-200">
              Timeline
            </h4>

            <div className="space-y-3">

              {resultado.timeline?.map(
                (evento: any, index: number) => (

                  <div
                    key={index}
                    className="border-l border-blue-500/30 pl-4 py-2"
                  >

                    <p className="text-blue-300 text-sm">
                      {evento.data}
                    </p>

                    <p className="text-white font-medium">
                      {evento.titulo}
                    </p>

                    <p className="text-white/60 text-sm">
                      {evento.descricao}
                    </p>

                  </div>

                )
              )}

            </div>

          </div>

          {/* Análise Previdenciária */}
          <div className="mt-10">

            <h4 className="text-xl mb-4 text-blue-200">
              Análise Previdenciária
            </h4>

            <div className="grid grid-cols-2 gap-4 mb-6">

              <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-4">

                <p className="text-white/50 text-sm">
                  Tempo contributivo
                </p>

                <p className="text-white text-xl font-semibold">
                  {resultado.analise?.tempo_total}
                </p>

              </div>

              <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-4">

                <p className="text-white/50 text-sm">
                  Vínculos
                </p>

                <p className="text-white text-xl font-semibold">
                  {resultado.analise?.quantidade_vinculos}
                </p>

              </div>

              <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-4">

                <p className="text-white/50 text-sm">
                  Empresas
                </p>

                <p className="text-white text-xl font-semibold">
                  {resultado.analise?.quantidade_empresas}
                </p>

              </div>

              <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-4">

                <p className="text-white/50 text-sm">
                  Vínculo ativo
                </p>

                <p className="text-white text-xl font-semibold">
                  {resultado.analise?.possui_vinculo_ativo
                    ? "Sim"
                    : "Não"}
                </p>

              </div>

            </div>

            <div className="bg-black/20 border border-blue-500/10 rounded-2xl p-6">

              <p className="text-white/80 leading-relaxed whitespace-pre-line">
                {resultado.analise?.analise_humana}
              </p>

            </div>

          </div>
          <button
  onClick={exportarResumoPDF}
  className="mt-8 w-full bg-blue-500/20 border border-blue-400/30 hover:bg-blue-500/30 transition-all duration-300 rounded-2xl py-4 text-white font-medium"
>
  Exportar resumo em PDF
</button>

        </div>

      )}

    </main>

  );
}