import { useState } from "react";

const perguntas = [
  {
    pergunta: "O que é o Hossi360?",
    resposta:
      "O Hossi360 é uma plataforma de gestão de atividades que ajuda organizações a organizar tarefas, acompanhar projetos, coordenar equipas e monitorizar o progresso do trabalho num único espaço.",
  },
  {
    pergunta: "Como posso começar a utilizar o Hossi360?",
    resposta:
      "Pode começar por criar uma conta gratuita. Depois do registo, poderá configurar a sua organização e começar a utilizar as funcionalidades disponíveis no plano escolhido.",
  },
  {
    pergunta: "O Hossi360 disponibiliza um plano gratuito?",
    resposta:
      "Sim. O Hossi360 disponibiliza um plano gratuito com acesso limitado e uma capacidade definida de utilizadores e armazenamento. Pode escolher um plano superior quando precisar de mais recursos.",
  },
  {
    pergunta: "Qual é a diferença entre os planos disponíveis?",
    resposta:
      "Os planos diferenciam-se principalmente pelo número de utilizadores, espaço de armazenamento e recursos disponibilizados. Os planos avançados oferecem maior capacidade para organizações com necessidades superiores.",
  },
  {
    pergunta: "Posso alterar o meu plano posteriormente?",
    resposta:
      "Sim. Poderá escolher outro plano de acordo com as necessidades da sua organização e a capacidade de utilização pretendida.",
  },
  {
    pergunta: "Quais são os períodos de pagamento disponíveis?",
    resposta:
      "Os planos pagos disponibilizam opções de pagamento mensal, trimestral, semestral e anual. O valor é apresentado de acordo com o período selecionado.",
  },
  {
    pergunta: "Posso adicionar mais colaboradores à minha organização?",
    resposta:
      "O número de colaboradores permitido depende do plano contratado. Para organizações que necessitam de mais utilizadores, existem planos com capacidades superiores.",
  },
  {
    pergunta: "O que acontece quando atinjo o limite de armazenamento?",
    resposta:
      "O espaço disponível depende do plano escolhido. Quando a organização precisar de mais capacidade, poderá considerar a mudança para um plano com maior armazenamento.",
  },
];

export default function PerguntasFrequentes() {
  const [perguntaAberta, setPerguntaAberta] = useState(0);

  const alternarPergunta = (index) => {
    setPerguntaAberta((atual) => (atual === index ? null : index));
  };

  return (
    <section
      id="perguntas-frequentes"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Cabeçalho */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
            Perguntas frequentes
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted">
            Encontre respostas às principais dúvidas sobre o Hossi360,
            os planos disponíveis e a utilização da plataforma.
          </p>
        </div>

        {/* Lista de perguntas */}
        <div className="mx-auto max-w-4xl space-y-4">
          {perguntas.map((item, index) => {
            const aberta = perguntaAberta === index;

            return (
              <div
                key={item.pergunta}
                className={`rounded-lg border transition-colors duration-300 ${
                  aberta
                    ? "border-brand-500"
                    : "border-gray-200 hover:border-brand-500"
                }`}
              >
                {/* Pergunta */}
                <button
                  type="button"
                  onClick={() => alternarPergunta(index)}
                  aria-expanded={aberta}
                  aria-controls={`resposta-${index}`}
                  className="flex w-full cursor-pointer items-center justify-between gap-5 p-5 text-left sm:p-6"
                >
                  <span className="text-sm font-semibold leading-6 text-brand-900 sm:text-base">
                    {item.pergunta}
                  </span>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      aberta
                        ? "rotate-180 bg-brand-500 text-white"
                        : "bg-brand-500/10 text-brand-700"
                    }`}
                  >
                    <i className="fas fa-chevron-down text-xs" />
                  </span>
                </button>

                {/* Resposta com transição */}
                <div
                  id={`resposta-${index}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${
                    aberta
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                      <div className="border-t border-gray-100 pt-4">
                        <p className="text-sm leading-7 text-muted">
                          {item.resposta}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
