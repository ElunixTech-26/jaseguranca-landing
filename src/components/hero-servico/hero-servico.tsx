import { BsWhatsapp, BsTelephone, BsGeoAltFill, BsCheckCircleFill } from "react-icons/bs";
import { linkWhatsapp, TELEFONE } from "@/lib/origem";
import { CIDADES } from "@/lib/cidades";

// Visual dos selos e das cidades: "cartao" (blocos com fundo) ou "minimalista" (só ícone + texto)
const ESTILO: "cartao" | "minimalista" = "minimalista";

interface HeroServicoProps {
  subtitulo: string;
  mensagemWhatsapp: string;  
  destaques: string[];
  preco?: string;             
  rastreio: string;          
}

// Bloco logo abaixo do H1 das páginas de serviço: quem chega do anúncio
// já vê como pedir orçamento, onde a J.A atende e por que confiar.
export default function HeroServico({ subtitulo, mensagemWhatsapp, destaques, preco, rastreio }: HeroServicoProps) {
  return (
    <div className="max-w-3xl mx-auto text-center mb-14">
      <p className="text-(--color-text-primary) text-lg md:text-xl leading-relaxed mb-8">
        {subtitulo}
      </p>

      {preco && (() => {
        // "A partir de ... · instalação inclusa · até 3x sem juros" vira 2 linhas: valor em destaque, condições embaixo
        const [valor, ...condicoes] = preco.split(" · ");
        const pagamento = condicoes.join(" · ");
        return (
          <div className="mx-auto mb-6 max-w-md rounded-2xl border border-(--color-secondary)/40 bg-(--color-secondary)/10 px-5 py-3">
            <p className="text-white font-bold text-base md:text-lg leading-snug">
              {valor.replace(/ (o metro|instalado)$/, "\u00a0$1").replace(/R\$ /g, "R$\u00a0")}
            </p>
            {pagamento && (
              <p className="text-(--color-secondary) text-sm font-semibold mt-0.5">{pagamento}</p>
            )}
          </div>
        );
      })()}

      <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
        <a
          href={linkWhatsapp(`Olá, vim pelo site! ${mensagemWhatsapp}`)}
          target="_blank"
          rel="noopener noreferrer"
          data-track={rastreio}
          className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-4 font-semibold text-white shadow-lg transition-transform hover:scale-105"
        >
          <BsWhatsapp size={20} /> Pedir orçamento no WhatsApp
        </a>
        <a
          href={`tel:${TELEFONE}`}
          data-track={`${rastreio}_ligar`}
          className="flex items-center justify-center gap-2 rounded-full border border-(--color-secondary) px-7 py-4 font-semibold text-white transition-colors hover:bg-(--color-secondary)/15"
        >
          <BsTelephone size={18} /> Ligar agora
        </a>
      </div>

      {ESTILO === "cartao" ? (
        <>
          {/* Selos em cartões: grade 2x2 no celular, linha única no desktop */}
          <ul className="grid grid-cols-2 gap-2 md:flex md:flex-wrap md:justify-center md:gap-3 mb-4">
            {destaques.map((d) => (
              <li
                key={d}
                className="flex items-center gap-2 rounded-xl border border-(--color-border-subtle) bg-(--color-dark-surface) px-3 py-2.5 text-left text-[13px] leading-tight text-white md:px-4 md:text-sm"
              >
                <BsCheckCircleFill className="shrink-0 text-(--color-secondary)" size={14} />
                <span>{d}</span>
              </li>
            ))}
          </ul>

          <div className="rounded-xl border border-(--color-border-subtle) bg-(--color-dark-surface) px-4 py-3">
            <p className="flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-(--color-secondary) mb-2">
              <BsGeoAltFill size={12} /> Atendemos
            </p>
            <ul className="flex flex-wrap justify-center gap-1.5">
              {CIDADES.map((c) => (
                <li
                  key={c}
                  className="rounded-full bg-(--color-dark-bg) border border-(--color-border-subtle) px-3 py-1 text-xs text-(--color-text-primary)"
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </>
      ) : (
        <>
          {/* Selos minimalistas: grade 2x2 alinhada à esquerda, sem fundo */}
          <ul className="mx-auto grid max-w-sm grid-cols-2 gap-x-5 gap-y-3 text-left md:max-w-none md:flex md:flex-wrap md:justify-center md:gap-x-6">
            {destaques.map((d) => (
              <li key={d} className="flex items-start gap-2 text-[13px] leading-snug text-white md:items-center md:text-sm">
                <BsCheckCircleFill className="mt-0.5 shrink-0 text-(--color-secondary) md:mt-0" size={14} />
                <span>{d}</span>
              </li>
            ))}
          </ul>

          {/* Divisor fino separando selos e cidades */}
          <div className="mx-auto my-6 h-px w-16 bg-(--color-border-subtle)" />

          <p className="flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-(--color-secondary) mb-2">
            <BsGeoAltFill size={12} /> Atendemos
          </p>
          {/* flex-wrap: quebra a linha entre as cidades, nunca no meio do nome */}
          <ul className="mx-auto flex max-w-sm flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm leading-relaxed text-(--color-text-primary) md:max-w-none">
            {CIDADES.map((c, i) => (
              <li key={c} className="flex items-center gap-2 whitespace-nowrap">
                {c}
                {i < CIDADES.length - 1 && <span className="text-(--color-secondary)">•</span>}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
