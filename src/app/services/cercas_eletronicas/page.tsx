import Breadcrumbs from "@/components/breadcrumbs/breadcrumbs";
import Cta from "@/components/cta/cta";
import styles from '@/app/services/cameras/CameraPage.module.css'
import { Metadata } from "next";
import Image from "next/image";
import Faq from "@/components/faq/faq";
import ManutencaoCerca from "@/components/manutencao-cerca/manutencao-cerca";
import CercaAnimada from "@/components/cerca-animada/cerca-animada";
import HeroServico from "@/components/hero-servico/hero-servico";
import Avaliacoes from "@/components/avaliacoes/avaliacoes";
import { avaliacoesCerca } from "@/data/avaliacoes";
import { faqCerca } from "@/data/faq";

export const metadata: Metadata = {
  title: "Cerca Elétrica e Concertina: Instalação e Manutenção | J.A Segurança",
  description: "Instalação, manutenção e conserto de cerca elétrica e concertina em Canoas e região. Cerca sem choque ou disparando sozinha? Fale com o técnico.",
  keywords: ["cerca elétrica canoas", "manutenção de cerca elétrica", "conserto de cerca elétrica", "concertina", "proteção perimetral", "segurança residencial em canoas", "J.A Segurança"],
  openGraph: {
    title: "Cercas Elétricas e Concertinas | J.A Segurança",
    description: "Crie uma barreira intransponível no seu patrimônio.",
    images: ["/illustrative/cercas-card.png"],
  },
};

const fotosTrabalhos = [
  {
    src: "/leo-instalando-cerca.jpg",
    alt: "Técnico da J.A Segurança instalando cerca elétrica",
    legenda: "Instalação feita pela equipe da J.A",
    posicao: "center",
  },
  {
    src: "/cerca-concertina.png",
    alt: "Cerca elétrica com concertina instalada sobre muro",
    legenda: "Cerca elétrica com concertina",
    posicao: "center",
  },
  {
    src: "/cerca-eletronica-1.jpeg",
    alt: "Cerca elétrica instalada com placa de aviso de perigo",
    legenda: "Cerca com placa de aviso",
    posicao: "center 30%",
  },
];

const passosInstalacao = [
  {
    numero: "01",
    titulo: "Dimensionamento de Hastes",
    descricao: "Calculamos a altura e o espaçamento ideal das hastes de alumínio para garantir que a barreira respeite a legislação local e ofereça máxima segurança."
  },
  {
    numero: "02",
    titulo: "Fixação e Tensionamento",
    descricao: "Instalamos fios de aço inox com isoladores de alta resistência, garantindo que a cerca permaneça tensionada e ativa sob qualquer condição climática."
  },
  {
    numero: "03",
    titulo: "Central de Choque Inteligente",
    descricao: "Instalamos a central de choque com sistema de monitoramento: se o fio for cortado ou tocado, um alarme sonoro é disparado na hora. Com central compatível, o alerta também chega no seu celular."
  },
  {
    numero: "04",
    titulo: "Concertinas e Acabamento",
    descricao: "Para perímetros críticos, aplicamos concertinas de aço galvalume com pontas perfurantes, instaladas com fixação reforçada para impedir qualquer tentativa de escalada."
  }
];

export default function CercasPage(){
    return (
    <main className={styles.main}>

      <div className="max-w-7xl mx-auto px-6">
          <Breadcrumbs />
      </div>


      {/* HERO DA PÁGINA */}
      <section className={styles.heroSection}>
        <div className="w-full text-center items-center flex flex-col justify-center">
          <h1 className="pageTitle">
          Cercas Elétricas e Concertinas em <span className="text-(--color-secondary)">Canoas</span><br/>Sua Primeira Linha de Defesa
          </h1>
        </div>
        <HeroServico
          subtitulo="Proteja o muro antes que alguém tente pular. A cerca elétrica afasta o invasor e dispara a sirene se alguém tocar ou cortar o fio."
          mensagemWhatsapp="Gostaria de um orçamento de cerca elétrica."
          preco="A partir de R$ 850 + R$ 40 o metro · instalação inclusa · até 3x sem juros"
          destaques={["20 anos, +200 instalações", "Orçamento grátis", "Centrais Intelbras e PPA", "Casas, empresas e condomínios"]}
          rastreio="hero_cerca"
        />
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            
            <p className="text-(--color-text-secondary) text-lg mb-6 leading-relaxed max-w-2xl">
              A segurança começa antes mesmo de qualquer tentativa de invasão. Com soluções de cercas elétricas e concertinas, você cria uma barreira eficiente que protege seu patrimônio desde o perímetro. Para quem busca mais proteção e tranquilidade, esse é um dos métodos mais eficazes disponíveis hoje.
            </p>

            <p className="text-(--color-text-secondary) text-lg mb-6 leading-relaxed max-w-2xl">
              Trabalhamos com instalação e manutenção de cercas elétricas em Canoas e região, utilizando materiais de alta resistência como aço galvalume e tecnologia confiável da <strong className="text-white">Intelbras</strong> e <strong className="text-white">PPA</strong>. O sistema não apenas dificulta o acesso, mas também atua de forma preventiva, emitindo alertas imediatos em caso de tentativa de corte, toque ou violação.
            </p>

            <p className="text-(--color-text-secondary) text-lg mb-6 leading-relaxed max-w-2xl">
              Além da proteção física, a cerca elétrica funciona como um forte elemento dissuasivo. Residências, empresas e condomínios que investem nesse tipo de solução reduzem significativamente os riscos de invasão, combinando segurança ativa com baixo custo de manutenção.
            </p>

            <p className="text-(--color-text-secondary) text-lg mb-8 leading-relaxed max-w-2xl">
              Atendemos Canoas, Esteio, Sapucaia do Sul, São Leopoldo e Nova Santa Rita, levando projetos personalizados de proteção perimetral que se adaptam à realidade de cada cliente. Fale com nossa equipe e descubra a melhor solução para manter seu espaço seguro 24 horas por dia.
            </p>
            <ul className={`${styles.checks} flex flex-col items-center lg:items-start`}>
              <li className="flex gap-3 items-center">
                <span className="text-(--color-secondary)">✔</span> Centrais <strong className="text-white">Intelbras</strong> e <strong className="text-white">PPA</strong> de alta potência
              </li>
              <li className="flex gap-3 items-center">
                <span className="text-(--color-secondary)">✔</span> Concertinas em aço galvalume (resistência à corrosão)
              </li>
              <li className="flex gap-3 items-center">
                <span className="text-(--color-secondary)">✔</span> Monitoramento inteligente: disparo imediato em caso de corte
              </li>
            </ul>
          </div>

          
          <div className="w-full max-w-[600px] mx-auto aspect-[6/5]">
            <CercaAnimada />
          </div>

        </div>
      </section>

      {/* SEÇÃO COMO FUNCIONA */}
      <section className={styles.timelineSection}>
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-white font-poppins">Como funciona a instalação?</h2>
        </div>

        <div className={styles.timelineWrapper}>
          <div className={styles.line}></div>

          {passosInstalacao.map((passo, index) => (
            <div 
              key={index} 
              className={`${styles.stepRow} ${index % 2 !== 0 ? styles.stepRowInverse : ""} ${styles.animateIn}`}
              style={{ animationDelay: `${0.3 + index * 0.15}s` }}
            >
              <div className={styles.card}>
                <span className={styles.number}>{passo.numero}</span>
                <h3 className="text-xl font-bold text-white mt-4 mb-2">{passo.titulo}</h3>
                <p className="text-(--color-text-secondary) leading-relaxed">
                  {passo.descricao}
                </p>
              </div>

              <div className={styles.dot}></div>
              
              {/* Espaçador invisível para manter o grid no desktop */}
              <div className="hidden md:block w-[45%]"></div>
            </div>
          ))}
        </div>
      </section>

      {/* TRABALHOS REAIS */}
      <section className="px-6 py-24 bg-(--color-dark-bg)">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-(--color-secondary) font-semibold uppercase tracking-widest text-sm">
              Trabalhos da J.A
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white font-poppins mt-2">
              Cercas instaladas na região
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {fotosTrabalhos.map((foto) => (
              <figure
                key={foto.src}
                className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-(--color-border-subtle)"
              >
                <Image
                  src={foto.src}
                  alt={foto.alt}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  style={{ objectPosition: foto.posicao }}
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-5 pt-10 pb-4 text-sm font-semibold text-white">
                  {foto.legenda}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Avaliacoes itens={avaliacoesCerca} />

      <ManutencaoCerca />

      <Cta servicoPadrao="Cerca Eletrônica" />
      <Faq itens={faqCerca} />
      
    </main>
  );
}