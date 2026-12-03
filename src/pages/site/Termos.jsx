import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

const secoes = [
  { id: "aceitacao", titulo: "1. Aceitação dos termos" },
  { id: "plataforma", titulo: "2. Sobre a plataforma" },
  { id: "conta", titulo: "3. Registo e conta" },
  { id: "responsabilidades", titulo: "4. Responsabilidades do utilizador" },
  { id: "utilizacao", titulo: "5. Utilização permitida" },
  { id: "conteudos", titulo: "6. Dados e conteúdos" },
  { id: "disponibilidade", titulo: "7. Disponibilidade dos serviços" },
  { id: "propriedade", titulo: "8. Propriedade intelectual" },
  { id: "terceiros", titulo: "9. Serviços de terceiros" },
  { id: "suspensao", titulo: "10. Suspensão e encerramento" },
  { id: "responsabilidade", titulo: "11. Limitação de responsabilidade" },
  { id: "alteracoes", titulo: "12. Alterações aos termos" },
  { id: "legislacao", titulo: "13. Legislação aplicável" },
  { id: "contactos", titulo: "14. Contactos" },
];

export default function Termos() {
  return (
    <>
      <title>Termos de Utilização | Hossi360</title>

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
              Termos de Utilização
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
              Conheça as condições que regulam o acesso e a utilização
              do Hossi360. Ao utilizar a plataforma, concorda com os
              termos e condições aqui apresentados.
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

          {/* Termos */}
          <article className="min-w-0 rounded-lg border border-gray-200 bg-white p-6 sm:p-10">

            {/* 1. Aceitação */}
            <section id="aceitacao" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-900">
                1. Aceitação dos termos
              </h2>

              <p className="mt-4 text-sm leading-8 text-muted">
                Os presentes Termos de Utilização estabelecem as condições
                aplicáveis ao acesso e à utilização da plataforma Hossi360.
                Ao criar uma conta, aceder ou utilizar os serviços,
                o utilizador declara que leu, compreendeu e aceita
                as condições aqui estabelecidas.
              </p>

              <p className="mt-4 text-sm leading-8 text-muted">
                Caso não concorde com alguma destas condições, deverá
                abster-se de utilizar a plataforma.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 2. Plataforma */}
            <section id="plataforma" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-900">
                2. Sobre a plataforma
              </h2>

              <p className="mt-4 text-sm leading-8 text-muted">
                O Hossi360 é uma plataforma digital destinada a apoiar
                a gestão e organização de atividades, tarefas, projetos
                e equipas, permitindo aos utilizadores acompanhar
                o desenvolvimento dos seus trabalhos e colaborar
                de forma organizada.
              </p>

              <p className="mt-4 text-sm leading-8 text-muted">
                As funcionalidades disponibilizadas poderão variar
                de acordo com o plano contratado, o tipo de conta
                e as configurações da organização.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 3. Registo */}
            <section id="conta" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-900">
                3. Registo e conta
              </h2>

              <p className="mt-4 text-sm leading-8 text-muted">
                Para utilizar determinadas funcionalidades do Hossi360,
                poderá ser necessário criar uma conta e fornecer
                informações solicitadas durante o processo de registo.
              </p>

              <p className="mt-4 text-sm leading-8 text-muted">
                Ao criar uma conta, o utilizador compromete-se a:
              </p>

              <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-muted">
                <li>Fornecer informações verdadeiras, completas e atualizadas.</li>
                <li>Manter os dados da sua conta atualizados.</li>
                <li>Proteger as suas credenciais de acesso.</li>
                <li>Não permitir a utilização indevida da sua conta por terceiros.</li>
                <li>Comunicar situações de acesso não autorizado de que tenha conhecimento.</li>
              </ul>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 4. Responsabilidades */}
            <section id="responsabilidades" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-900">
                4. Responsabilidades do utilizador
              </h2>

              <p className="mt-4 text-sm leading-8 text-muted">
                O utilizador é responsável pelas atividades realizadas
                através da sua conta e pela utilização adequada dos
                recursos disponibilizados pela plataforma.
              </p>

              <p className="mt-4 text-sm leading-8 text-muted">
                Compete igualmente ao utilizador garantir que os dados,
                documentos e demais informações introduzidos na plataforma
                podem ser legitimamente utilizados e partilhados no âmbito
                das suas atividades.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 5. Utilização permitida */}
            <section id="utilizacao" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-900">
                5. Utilização permitida
              </h2>

              <p className="mt-4 text-sm leading-8 text-muted">
                A utilização do Hossi360 deve respeitar a legislação
                aplicável, os presentes termos e os direitos de outros
                utilizadores.
              </p>

              <p className="mt-4 text-sm leading-8 text-muted">
                Não é permitido utilizar a plataforma para:
              </p>

              <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-muted">
                <li>Realizar atividades ilícitas ou fraudulentas.</li>
                <li>Obter acesso não autorizado a contas ou informações.</li>
                <li>Comprometer a segurança ou o funcionamento da plataforma.</li>
                <li>Distribuir conteúdos maliciosos ou prejudiciais.</li>
                <li>Violar direitos de propriedade intelectual de terceiros.</li>
                <li>Utilizar os serviços de forma abusiva ou que prejudique outros utilizadores.</li>
              </ul>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 6. Dados e conteúdos */}
            <section id="conteudos" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-900">
                6. Dados e conteúdos
              </h2>

              <p className="mt-4 text-sm leading-8 text-muted">
                Os conteúdos introduzidos pelos utilizadores, incluindo
                informações sobre atividades, tarefas, projetos e
                documentos, permanecem sujeitos aos direitos e
                responsabilidades dos respetivos titulares.
              </p>

              <p className="mt-4 text-sm leading-8 text-muted">
                O utilizador é responsável por garantir que possui
                autorização para introduzir, armazenar ou partilhar
                esses conteúdos através da plataforma.
              </p>

              <p className="mt-4 text-sm leading-8 text-muted">
                A utilização e o tratamento de dados pessoais no âmbito
                dos serviços são igualmente regulados pela nossa
                <Link
                  to="/privacidade"
                  className="mx-1 font-semibold text-brand-700 transition-colors hover:text-brand-500"
                >
                  Política de Privacidade
                </Link>
                .
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 7. Disponibilidade */}
            <section id="disponibilidade" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-900">
                7. Disponibilidade dos serviços
              </h2>

              <p className="mt-4 text-sm leading-8 text-muted">
                O Hossi360 procura assegurar o funcionamento adequado
                e contínuo da plataforma. No entanto, poderão ocorrer
                interrupções temporárias por motivos de manutenção,
                atualização, falhas técnicas ou circunstâncias fora
                do controlo da equipa responsável.
              </p>

              <p className="mt-4 text-sm leading-8 text-muted">
                Sempre que possível, serão adotadas medidas para reduzir
                os impactos dessas interrupções e restabelecer
                o funcionamento dos serviços.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 8. Propriedade intelectual */}
            <section id="propriedade" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-900">
                8. Propriedade intelectual
              </h2>

              <p className="mt-4 text-sm leading-8 text-muted">
                A identidade visual, os elementos gráficos, o design,
                a estrutura, o software e os demais componentes
                disponibilizados pelo Hossi360 estão protegidos
                pelos direitos de propriedade intelectual aplicáveis.
              </p>

              <p className="mt-4 text-sm leading-8 text-muted">
                Salvo autorização expressa ou disposição legal em
                contrário, não é permitido copiar, modificar, distribuir,
                reproduzir ou explorar comercialmente esses elementos.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 9. Serviços de terceiros */}
            <section id="terceiros" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-900">
                9. Serviços de terceiros
              </h2>

              <p className="mt-4 text-sm leading-8 text-muted">
                A plataforma poderá integrar ou utilizar serviços,
                ferramentas e recursos disponibilizados por terceiros
                para apoiar o seu funcionamento.
              </p>

              <p className="mt-4 text-sm leading-8 text-muted">
                A utilização desses serviços poderá estar sujeita
                a condições próprias dos respetivos fornecedores.
                O utilizador deverá respeitar os termos e políticas
                aplicáveis a esses serviços.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 10. Suspensão */}
            <section id="suspensao" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-900">
                10. Suspensão e encerramento da conta
              </h2>

              <p className="mt-4 text-sm leading-8 text-muted">
                O acesso à plataforma poderá ser suspenso ou encerrado
                quando forem identificadas situações de utilização
                indevida, violação destes termos, riscos de segurança
                ou outras circunstâncias que justifiquem essa medida.
              </p>

              <p className="mt-4 text-sm leading-8 text-muted">
                Sempre que aplicável e possível, o utilizador poderá
                ser informado sobre os motivos da suspensão ou
                encerramento e sobre os procedimentos disponíveis.
              </p>

              <p className="mt-4 text-sm leading-8 text-muted">
                O utilizador poderá igualmente solicitar o encerramento
                da sua conta através dos canais de contacto
                disponibilizados pelo Hossi360, observadas as condições
                aplicáveis à conservação de dados.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 11. Limitação de responsabilidade */}
            <section id="responsabilidade" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-900">
                11. Limitação de responsabilidade
              </h2>

              <p className="mt-4 text-sm leading-8 text-muted">
                O Hossi360 disponibiliza ferramentas de apoio à gestão
                e organização de atividades. A utilização dessas
                ferramentas não substitui a análise, a supervisão
                e a tomada de decisões por parte dos utilizadores
                e das respetivas organizações.
              </p>

              <p className="mt-4 text-sm leading-8 text-muted">
                Na medida permitida pela legislação aplicável,
                a entidade responsável não poderá ser responsabilizada
                por danos decorrentes da utilização indevida da
                plataforma, de informações incorretas introduzidas
                pelos utilizadores ou de situações externas fora
                do seu controlo.
              </p>

              <p className="mt-4 text-sm leading-8 text-muted">
                Esta disposição não exclui responsabilidades que,
                nos termos da lei, não possam ser afastadas ou limitadas.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 12. Alterações */}
            <section id="alteracoes" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-900">
                12. Alterações aos termos
              </h2>

              <p className="mt-4 text-sm leading-8 text-muted">
                Os presentes Termos de Utilização poderão ser atualizados
                sempre que necessário, nomeadamente em consequência
                de alterações nos serviços, nas funcionalidades
                ou na legislação aplicável.
              </p>

              <p className="mt-4 text-sm leading-8 text-muted">
                A versão atualizada será disponibilizada nesta página,
                acompanhada da respetiva data de atualização.
                A continuidade da utilização da plataforma após
                a entrada em vigor das alterações representa
                a aceitação dos novos termos, quando legalmente aplicável.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 13. Legislação */}
            <section id="legislacao" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-900">
                13. Legislação aplicável
              </h2>

              <p className="mt-4 text-sm leading-8 text-muted">
                Os presentes Termos de Utilização são interpretados
                de acordo com a legislação aplicável na República
                de Angola, sem prejuízo de outras normas legais
                que possam ser aplicáveis em função da natureza
                dos serviços e das partes envolvidas.
              </p>

              <p className="mt-4 text-sm leading-8 text-muted">
                Quaisquer questões ou conflitos relacionados com
                a utilização da plataforma deverão ser tratados
                nos termos da legislação aplicável.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 14. Contactos */}
            <section id="contactos" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-900">
                14. Contactos
              </h2>

              <p className="mt-4 text-sm leading-8 text-muted">
                Para questões relacionadas com estes Termos de Utilização,
                esclarecimentos sobre os serviços ou pedidos de assistência,
                poderá entrar em contacto com a equipa do Hossi360 através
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
                    Para dúvidas, informações e questões relacionadas
                    com os termos de utilização da plataforma.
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
                    Para esclarecimentos e assistência relacionados
                    com a utilização do Hossi360.
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-lg border border-gray-200 p-5">
                <p className="text-sm leading-7 text-muted">
                  Para mais informações ou para entrar em contacto
                  com a nossa equipa, visite a página de contactos.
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

            {/* Regresso à página inicial */}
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
