import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

const secoes = [
  { id: "introducao", titulo: "1. Introdução" },
  { id: "dados-recolhidos", titulo: "2. Dados pessoais recolhidos" },
  { id: "finalidade", titulo: "3. Finalidade do tratamento" },
  { id: "fundamento", titulo: "4. Fundamento do tratamento" },
  { id: "partilha", titulo: "5. Partilha de dados" },
  { id: "conservacao", titulo: "6. Conservação dos dados" },
  { id: "seguranca", titulo: "7. Segurança da informação" },
  { id: "direitos", titulo: "8. Direitos dos titulares" },
  { id: "cookies", titulo: "9. Cookies e tecnologias semelhantes" },
  { id: "alteracoes", titulo: "10. Alterações à política" },
  { id: "contactos", titulo: "11. Contactos" },
];

export default function Privacidade() {
  return (
    <>
      <title>Política de Privacidade | Hossi360</title>

      {/* Cabeçalho */}
      <section className="bg-brand-900 pt-32 pb-16 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
          >
            <i className="fas fa-arrow-left text-xs" />
            Voltar à página inicial
          </Link>

          <div className="mt-8 max-w-3xl">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Política de Privacidade
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
              A sua privacidade é importante para nós. Conheça como o
              Hossi360 recolhe, utiliza, conserva e protege os seus dados
              pessoais durante a utilização da plataforma.
            </p>

            <p className="mt-6 text-xs text-white/60">
              Última atualização: 03 de dezembro de 2026
            </p>
          </div>
        </div>
      </section>

      {/* Conteúdo */}
      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[280px_1fr] lg:gap-16 lg:px-8">

          {/* Índice */}
          <aside className="h-fit lg:sticky lg:top-28">
            <div className="rounded-lg border border-gray-200 bg-white p-6">
              <h2 className="mb-5 text-base font-bold text-brand-900">
                Nesta página
              </h2>

              <nav className="space-y-3">
                {secoes.map((secao) => (
                  <HashLink
                    key={secao.id}
                    smooth
                    to={`#${secao.id}`}
                    className="block text-sm leading-6 text-muted transition-colors duration-300 hover:text-brand-700"
                  >
                    {secao.titulo}
                  </HashLink>
                ))}
              </nav>
            </div>
          </aside>

          {/* Política de privacidade */}
          <article className="min-w-0 rounded-lg border border-gray-200 bg-white p-6 sm:p-10">

            {/* 1. Introdução */}
            <section id="introducao" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-900">
                1. Introdução
              </h2>

              <p className="mt-4 text-sm leading-8 text-muted">
                A presente Política de Privacidade estabelece os princípios
                e as práticas relativos à recolha e ao tratamento de dados
                pessoais no âmbito da utilização do Hossi360, uma plataforma
                destinada à gestão e organização de atividades, tarefas,
                projetos e equipas.
              </p>

              <p className="mt-4 text-sm leading-8 text-muted">
                O Hossi360 compromete-se a respeitar a privacidade dos seus
                utilizadores e a tratar os seus dados pessoais de forma
                responsável, transparente e adequada às finalidades para as
                quais foram recolhidos, observando a legislação aplicável
                na República de Angola, nomeadamente a Lei n.º 22/11,
                de 17 de Junho.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 2. Dados recolhidos */}
            <section id="dados-recolhidos" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-900">
                2. Dados pessoais recolhidos
              </h2>

              <p className="mt-4 text-sm leading-8 text-muted">
                Durante o registo e a utilização da plataforma, poderão
                ser recolhidos diferentes tipos de informações, conforme
                as funcionalidades utilizadas:
              </p>

              <div className="mt-5 space-y-5">
                <div>
                  <h3 className="font-semibold text-brand-900">
                    2.1. Dados de identificação
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-muted">
                    Nome completo, endereço de e-mail, número de telefone
                    e outras informações necessárias à identificação
                    do utilizador.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-brand-900">
                    2.2. Dados da conta e organização
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-muted">
                    Tipo de utilizador, informações da organização,
                    dados de perfil e informações relacionadas com
                    a gestão dos membros e respetivas permissões.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-brand-900">
                    2.3. Dados de utilização
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-muted">
                    Informações relacionadas com atividades, tarefas,
                    projetos, interações e operações realizadas na
                    plataforma.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-brand-900">
                    2.4. Dados técnicos
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-muted">
                    Poderão ser recolhidas informações técnicas necessárias
                    ao funcionamento, manutenção e segurança da plataforma,
                    de acordo com a respetiva configuração.
                  </p>
                </div>
              </div>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 3. Finalidade */}
            <section id="finalidade" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-900">
                3. Finalidade do tratamento
              </h2>

              <p className="mt-4 text-sm leading-8 text-muted">
                Os dados pessoais recolhidos são utilizados para finalidades
                específicas relacionadas com a prestação e melhoria dos
                serviços disponibilizados pelo Hossi360, nomeadamente:
              </p>

              <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-muted">
                <li>Permitir o registo, a autenticação e a gestão das contas.</li>
                <li>Disponibilizar as funcionalidades da plataforma.</li>
                <li>Organizar atividades, tarefas, projetos e equipas.</li>
                <li>Gerir os acessos e as permissões dos utilizadores.</li>
                <li>Prestar assistência e responder a pedidos de suporte.</li>
                <li>Garantir a manutenção e segurança dos serviços.</li>
                <li>Cumprir obrigações legais e regulamentares aplicáveis.</li>
              </ul>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 4. Fundamento */}
            <section id="fundamento" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-900">
                4. Fundamento do tratamento
              </h2>

              <p className="mt-4 text-sm leading-8 text-muted">
                O tratamento dos dados pessoais será realizado com
                fundamento nas condições legalmente aplicáveis,
                considerando a finalidade de cada operação, incluindo
                o consentimento do titular, a execução de relações
                contratuais, o cumprimento de obrigações legais e
                outros fundamentos admitidos pela legislação.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 5. Partilha */}
            <section id="partilha" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-900">
                5. Partilha de dados
              </h2>

              <p className="mt-4 text-sm leading-8 text-muted">
                Os dados pessoais poderão ser disponibilizados a
                prestadores de serviços que apoiem o funcionamento
                da plataforma, nomeadamente serviços de alojamento,
                infraestrutura tecnológica, manutenção e segurança,
                sempre que necessário e nos termos legalmente permitidos.
              </p>

              <p className="mt-4 text-sm leading-8 text-muted">
                A comunicação de dados a outras entidades também poderá
                ocorrer quando existir obrigação legal ou outra condição
                que legitime essa comunicação. Os dados pessoais não
                deverão ser utilizados para finalidades incompatíveis
                com aquelas que justificaram a sua recolha.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 6. Conservação */}
            <section id="conservacao" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-900">
                6. Conservação dos dados
              </h2>

              <p className="mt-4 text-sm leading-8 text-muted">
                Os dados pessoais serão conservados durante o período
                necessário para cumprir as finalidades que justificaram
                a sua recolha, respeitando os prazos e as obrigações
                legais aplicáveis.
              </p>

              <p className="mt-4 text-sm leading-8 text-muted">
                Quando deixarem de ser necessários, os dados serão
                eliminados ou anonimizados, nos termos legalmente
                aplicáveis, salvo quando exista fundamento legítimo
                para a sua conservação.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 7. Segurança */}
            <section id="seguranca" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-900">
                7. Segurança da informação
              </h2>

              <p className="mt-4 text-sm leading-8 text-muted">
                O Hossi360 deverá adotar medidas técnicas e organizativas
                adequadas para proteger os dados pessoais contra acessos
                não autorizados, perda, alteração, divulgação ou destruição
                indevida.
              </p>

              <p className="mt-4 text-sm leading-8 text-muted">
                Os utilizadores também devem contribuir para a segurança
                das suas contas, mantendo as respetivas credenciais
                confidenciais e evitando partilhá-las com terceiros.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 8. Direitos */}
            <section id="direitos" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-900">
                8. Direitos dos titulares dos dados
              </h2>

              <p className="mt-4 text-sm leading-8 text-muted">
                Nos termos da legislação aplicável, os titulares dos dados
                pessoais podem exercer os direitos legalmente reconhecidos,
                incluindo:
              </p>

              <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-muted">
                <li>
                  <strong className="text-brand-900">Direito de informação:</strong>{" "}
                  conhecer as condições e finalidades do tratamento dos seus dados.
                </li>

                <li>
                  <strong className="text-brand-900">Direito de acesso:</strong>{" "}
                  obter informações sobre os dados pessoais tratados.
                </li>

                <li>
                  <strong className="text-brand-900">Direito de rectificação:</strong>{" "}
                  solicitar a correção de dados incorretos ou incompletos.
                </li>

                <li>
                  <strong className="text-brand-900">Direito de cancelamento:</strong>{" "}
                  solicitar o cancelamento dos dados nas condições previstas na lei.
                </li>

                <li>
                  <strong className="text-brand-900">Direito de oposição:</strong>{" "}
                  opor-se ao tratamento quando estejam reunidas as condições legais.
                </li>
              </ul>

              <p className="mt-4 text-sm leading-8 text-muted">
                Para exercer estes direitos, o titular poderá utilizar
                os contactos disponibilizados nesta política, indicando
                o pedido pretendido e as informações necessárias à sua
                identificação.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 9. Cookies */}
            <section id="cookies" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-900">
                9. Cookies e tecnologias semelhantes
              </h2>

              <p className="mt-4 text-sm leading-8 text-muted">
                O Hossi360 poderá utilizar cookies ou tecnologias
                semelhantes para assegurar o funcionamento da plataforma,
                melhorar a experiência de utilização e, caso sejam
                implementadas, analisar a utilização dos serviços.
              </p>

              <p className="mt-4 text-sm leading-8 text-muted">
                A utilização de tecnologias não essenciais deverá
                respeitar os requisitos legais aplicáveis e as opções
                disponibilizadas aos utilizadores.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 10. Alterações */}
            <section id="alteracoes" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-900">
                10. Alterações à política
              </h2>

              <p className="mt-4 text-sm leading-8 text-muted">
                Esta Política de Privacidade poderá ser atualizada
                sempre que necessário, nomeadamente em resultado de
                alterações na plataforma, nos serviços disponibilizados
                ou na legislação aplicável.
              </p>

              <p className="mt-4 text-sm leading-8 text-muted">
                A versão atualizada será disponibilizada nesta página,
                acompanhada da respetiva data de atualização.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 11. Contactos */}
            <section id="contactos" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-900">
                11. Contactos
              </h2>

              <p className="mt-4 text-sm leading-8 text-muted">
                Se tiver dúvidas sobre esta Política de Privacidade,
                pretender obter esclarecimentos ou exercer os seus
                direitos relativamente aos seus dados pessoais, poderá
                entrar em contacto com a equipa do Hossi360 através
                dos canais disponibilizados na plataforma.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">

                {/* Contacto por e-mail */}
                <div className="rounded-lg bg-background p-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-500/10 text-brand-700">
                    <i className="fas fa-envelope" />
                  </div>

                  <h3 className="mt-4 font-semibold text-brand-900">
                    Contacto por e-mail
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-muted">
                    Para questões relacionadas com privacidade e proteção
                    de dados pessoais.
                  </p>
                </div>

                {/* Apoio ao utilizador */}
                <div className="rounded-lg bg-background p-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-500/10 text-brand-700">
                    <i className="fas fa-headset" />
                  </div>

                  <h3 className="mt-4 font-semibold text-brand-900">
                    Apoio ao utilizador
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-muted">
                    Para esclarecimentos e assistência relacionados com
                    a utilização da plataforma.
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-lg border border-gray-200 p-5">
                <p className="text-sm leading-7 text-muted">
                  Para mais informações ou para entrar em contacto com
                  a nossa equipa, visite a página de contactos.
                </p>

                <Link
                  to="/#contactos"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-500"
                >
                  Ir para contactos
                  <i className="fas fa-arrow-right text-xs" />
                </Link>
              </div>
            </section>

            {/* Regresso ao início */}
            <div className="mt-12 border-t border-gray-100 pt-8">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-500"
              >
                <i className="fas fa-arrow-up text-xs" />
                Voltar ao início
              </Link>
            </div>

          </article>
        </div>
      </section>
    </>
  );
}
