import { BsStarFill, BsGoogle } from "react-icons/bs";
import {
  NOTA_MEDIA,
  TOTAL_AVALIACOES,
  LINK_AVALIACOES_GOOGLE,
  type Avaliacao,
} from "@/data/avaliacoes";

interface AvaliacoesProps {
  itens: Avaliacao[];
}

// Avaliações reais do Google (texto exatamente como está no perfil da J.A)
export default function Avaliacoes({ itens }: AvaliacoesProps) {
  if (itens.length === 0) return null;

  return (
    <section className="px-6 py-20 bg-(--color-dark-surface)">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-(--color-secondary) font-semibold uppercase tracking-widest text-sm">
            Quem já contratou
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white font-poppins mt-2">
            O que os clientes dizem no Google
          </h2>
          <p className="mt-4 flex items-center justify-center gap-2 text-white">
            <span className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <BsStarFill key={i} className="text-yellow-400" size={16} />
              ))}
            </span>
            <strong>{NOTA_MEDIA}</strong>
            <span className="text-(--color-text-secondary)">· {TOTAL_AVALIACOES} avaliações no Google</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {itens.map((a) => (
            <figure
              key={a.nome}
              className="rounded-2xl border border-(--color-border-subtle) bg-(--color-dark-bg) p-6 flex flex-col"
            >
              <div className="flex gap-1 mb-4" aria-label={`Nota ${a.nota} de 5`}>
                {Array.from({ length: a.nota }).map((_, i) => (
                  <BsStarFill key={i} className="text-yellow-400" />
                ))}
              </div>
              <blockquote className="text-(--color-text-secondary) leading-relaxed flex-1">
                “{a.texto}”
              </blockquote>
              <figcaption className="mt-4 flex items-center justify-between text-sm">
                <span className="text-white font-semibold">{a.nome}</span>
                <span className="flex items-center gap-1 text-(--color-text-muted)">
                  <BsGoogle /> Google
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="text-center mt-8">
          <a
            href={LINK_AVALIACOES_GOOGLE}
            target="_blank"
            rel="noopener noreferrer"
            className="text-(--color-secondary) underline underline-offset-4"
          >
            Ver todas as {TOTAL_AVALIACOES} avaliações no Google
          </a>
        </p>
      </div>
    </section>
  );
}
