import { linkWhatsapp } from "@/lib/origem";

// Selos da seção (confirmados pelo Léo em 27/11 e 01/12/2026)
const destaques = [
  "Atendimento em até 24h num raio de 8 km",
  "Consertamos cerca de qualquer empresa",
  "Vistoria gratuita para cercas na garantia",
];

const sinais = [
  {
    titulo: "Parou de dar choque",
    descricao: "O fio não dá choque ou a central não mostra tensão na linha.",
  },
  {
    titulo: "Alarme disparando sozinho",
    descricao: "A central apita ou a sirene dispara sem ninguém encostar na cerca.",
  },
  {
    titulo: "Fio solto ou rompido",
    descricao: "Fios frouxos, cheios de emenda ou arrebentados deixam trechos sem proteção.",
  },
  {
    titulo: "Galho ou mato encostando",
    descricao: "Vegetação em contato com o fio descarrega a cerca e causa falso alarme.",
  },
  {
    titulo: "Bateria fraca",
    descricao: "Quando falta luz a cerca deveria seguir ligada, mas desliga junto.",
  },
  {
    titulo: "Haste ou isolador quebrado",
    descricao: "Peças tortas, soltas ou quebradas abrem pontos fracos no perímetro.",
  },
];

const servicos = [
  "Revisão completa do sistema e teste de tensão em toda a linha",
  "Reparo ou troca da central de choque e da bateria",
  "Reaperto, troca de fios e correção de emendas",
  "Troca de hastes e isoladores danificados",
  "Ajuste do alarme e da sirene",
];

const MENSAGEM =
  "Olá, vim pelo site! Minha cerca elétrica está com problema e preciso de manutenção.";

export default function ManutencaoCerca() {
  return (
    <section
      id="manutencao"
      className="scroll-mt-24 px-6 py-24 bg-(--color-dark-bg)"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-(--color-secondary) font-semibold uppercase tracking-widest text-sm">
            Manutenção e conserto
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white font-poppins mt-2 mb-6">
            Sua cerca elétrica parou de funcionar?
          </h2>
          <p className="text-(--color-text-secondary) text-lg leading-relaxed max-w-3xl mx-auto">
            Cerca sem choque ou disparando à toa deixa o imóvel desprotegido e ainda incomoda
            a vizinhança. O técnico da J.A faz o diagnóstico e resolve o problema na sua casa
            ou empresa, em Canoas e região, mesmo que a cerca tenha sido instalada por outra empresa.
          </p>

          {destaques.length > 0 && (
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-6 text-white">
              {destaques.map((d) => (
                <span key={d} className="flex items-center gap-2">
                  <span className="text-(--color-secondary)">✔</span> {d}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Sinais de problema */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-14">
          {sinais.map((s) => (
            <div
              key={s.titulo}
              className="rounded-2xl border border-(--color-border-subtle) bg-(--color-dark-surface) p-6"
            >
              <h3 className="text-lg font-bold text-white mb-2">{s.titulo}</h3>
              <p className="text-(--color-text-secondary) leading-relaxed">{s.descricao}</p>
            </div>
          ))}
        </div>

        {/* O que fazemos + chamada */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center rounded-3xl border border-(--color-border-subtle) bg-(--color-dark-surface) p-8 md:p-12">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-white font-poppins mb-6">
              O que fazemos na manutenção
            </h3>
            <ul className="flex flex-col gap-3">
              {servicos.map((s) => (
                <li key={s} className="flex gap-3 items-start text-(--color-text-secondary)">
                  <span className="text-(--color-secondary)">✔</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center lg:text-left">
            <p className="text-white text-xl font-semibold mb-2">
              Conta pra gente o que está acontecendo
            </p>
            <p className="text-(--color-text-secondary) mb-6">
              Manda uma mensagem descrevendo o problema que o técnico te responde e já
              combina a visita.
            </p>
            <a
              href={linkWhatsapp(MENSAGEM)}
              target="_blank"
              rel="noopener noreferrer"
              data-track="manutencao_cerca"
              className="primary-button inline-block"
            >
              Pedir manutenção pelo WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
