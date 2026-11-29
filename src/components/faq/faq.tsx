'use client';

import { useState } from 'react';
import { BsPlus, BsDash } from 'react-icons/bs';
import { faqGeral, type FaqItem } from '@/data/faq';

interface FaqProps {
  itens?: FaqItem[];
}

export default function Faq({ itens = faqGeral }: FaqProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Dados estruturados: o Google entende as perguntas e respostas da página
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: itens.map((item) => ({
      "@type": "Question",
      name: item.pergunta,
      acceptedAnswer: { "@type": "Answer", text: item.resposta },
    })),
  };

  return (
    <section className="py-20 px-6 bg-(--color-dark-bg)">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">Dúvidas Frequentes</h2>

        <div className="space-y-4">
          {itens.map((item, index) => (
            <div key={index} className="border-b border-(--color-border-subtle)">
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                aria-expanded={activeIndex === index}
                className="w-full flex justify-between items-center py-6 text-left"
              >
                <span className="text-white font-semibold">{item.pergunta}</span>
                {activeIndex === index ? <BsDash className="text-(--color-secondary)" /> : <BsPlus className="text-(--color-secondary)" />}
              </button>

              {/* Resposta sempre no HTML (o Google lê); só fica escondida até abrir */}
              <div className={activeIndex === index ? "block" : "hidden"}>
                <p className="text-(--color-text-secondary) pb-6 leading-relaxed">
                  {item.resposta}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
