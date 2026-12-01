export interface FaqItem {
  pergunta: string;
  resposta: string;
}

const garantia: FaqItem = {
  pergunta: "Qual a garantia dos equipamentos e da instalação?",
  resposta:
    "Os equipamentos têm 12 meses de garantia, conforme o fabricante. Durante a garantia, a vistoria técnica é gratuita. Fora dela, o atendimento é cobrado normalmente.",
};

const mensalidade: FaqItem = {
  pergunta: "Preciso pagar mensalidade?",
  resposta:
    "Não. Você acessa suas câmeras e alarmes pelo celular, sem custo mensal. O sistema é seu, o controle é seu.",
};

// FAQ geral (home e demais páginas)
export const faqGeral: FaqItem[] = [
  garantia,
  {
    pergunta: "A instalação de câmeras ou alarmes demora muito?",
    resposta:
      "Em média, uma residência padrão é finalizada em um dia de trabalho. Trabalhamos com metodologia limpa: sem fios expostos desnecessariamente e com todo o cuidado para manter sua casa organizada.",
  },
  {
    pergunta: "Em caso de queda de energia, o sistema continua funcionando?",
    resposta:
      "Sim. Todos os nossos sistemas de alarme e cercas eletrificadas possuem baterias de backup integradas. Para sistemas de vídeo, recomendamos o uso de no-breaks, que podemos dimensionar para você.",
  },
  mensalidade,
];

export const faqCerca: FaqItem[] = [
  {
    pergunta: "Quanto custa uma cerca elétrica?",
    resposta:
      "A partir de R$ 850,00 mais R$ 40,00 por metro linear, com a instalação inclusa. O valor final depende do tamanho do muro e da central escolhida. O orçamento é gratuito e parcelamos em até 3x sem juros.",
  },
  {
    pergunta: "Quanto tempo leva a instalação?",
    resposta:
      "Depende do tamanho do perímetro. Mesmo cercas grandes ficam prontas em torno de 2 dias.",
  },
  {
    pergunta: "Dá para ligar e desligar a cerca à distância?",
    resposta:
      "Sim. Trabalhamos com centrais Intelbras e PPA que ligam e desligam pelo controle remoto e com modelos com zona de alarme que podem ser comandados pelo celular, por aplicativo.",
  },
  {
    pergunta: "Vocês instalam em empresas e condomínios?",
    resposta: "Sim. Atendemos residências, empresas e condomínios.",
  },
  {
    pergunta: "Vocês consertam cerca instalada por outra empresa?",
    resposta:
      "Sim. Fazemos manutenção e conserto em cercas elétricas de qualquer instalador, não só nas que a J.A instalou.",
  },
  {
    pergunta: "Em quanto tempo vocês atendem uma manutenção?",
    resposta:
      "Em até 24 horas para endereços num raio de 8 km da nossa base em Canoas. Para cercas dentro da garantia, a vistoria é gratuita.",
  },
  {
    pergunta: "A cerca continua funcionando quando falta luz?",
    resposta: "Sim. As centrais têm bateria de backup, que mantém a cerca ligada durante a falta de energia.",
  },
  garantia,
];

export const faqCameras: FaqItem[] = [
  {
    pergunta: "Quanto custa um kit de câmeras?",
    resposta:
      "Kit com 4 câmeras externas Full HD, DVR Intelbras com acesso pelo aplicativo e HD de 1 TB a partir de R$ 2.480,00, com a instalação inclusa. O orçamento é gratuito e parcelamos em até 3x sem juros.",
  },
  {
    pergunta: "Quantos dias fica gravado?",
    resposta:
      "Depende do tamanho do HD. Com 1 TB e 4 câmeras, as imagens ficam guardadas de 8 a 10 dias.",
  },
  {
    pergunta: "Se a internet cair, as câmeras continuam gravando?",
    resposta:
      "Sim. A gravação fica no aparelho (DVR) dentro do imóvel. Sem internet, você só perde o acesso pelo celular até ela voltar.",
  },
  {
    pergunta: "Consigo ver as câmeras pelo celular?",
    resposta: "Sim, pelo aplicativo da Intelbras, de qualquer lugar, em tempo real.",
  },
  {
    pergunta: "As câmeras detectam pessoas?",
    resposta: "As câmeras IP, via cabo ou Wi-Fi, têm detecção inteligente de pessoas.",
  },
  {
    pergunta: "E se faltar luz?",
    resposta:
      "Podemos incluir um no-break no orçamento, para as câmeras e o gravador continuarem funcionando durante a falta de energia.",
  },
  mensalidade,
  garantia,
];
