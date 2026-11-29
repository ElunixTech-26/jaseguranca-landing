// Avaliações REAIS do Google Meu Negócio da J.A, copiadas como estão no Google.
// Só entram clientes que o Léo liberou (27/11/2026). Nome: primeiro nome + inicial.

export interface Avaliacao {
  nome: string;
  texto: string;
  nota: number;
}

export const NOTA_MEDIA = "5,0";
export const TOTAL_AVALIACOES = "40";
export const LINK_AVALIACOES_GOOGLE =
  "https://search.google.com/local/reviews?placeid=ChIJt35c5YkNQiERfXDZvBfZ3SI";

const lucille: Avaliacao = {
  nome: "Lucille H.",
  nota: 5,
  texto:
    "Nossa empresa é atendida a dez anos pela JA, e sempre estivemos muito satisfeitos com a agilidade do atendimento, confiabilidade e valores praticados pela empresa. Recomendamos de olhos fechados para qualquer serviço que envolva segurança patrimonial da empresa e da nossa residência.",
};
const sergio: Avaliacao = {
  nome: "Sérgio S.",
  nota: 5,
  texto:
    "Instalação de câmeras 100%, profissional rápido e competente, serviço executado conforme o combinado, recomendo!",
};
const ane: Avaliacao = {
  nome: "Ane S.",
  nota: 5,
  texto:
    "Serviço executado rapidamente, com qualidade e profissionalismo, tanto na execução do serviço, quanto no esclarecimento de dúvidas antes e após a instalação de câmera e alarmes.",
};
const michele: Avaliacao = {
  nome: "Michele F.",
  nota: 5,
  texto:
    "Serviço de alta qualidade, atendimento excelente e muita profissionalismo. Recomendo para quem busca confiança, rapidez e um resultado impecável. Com certeza voltarei a fazer negócio!",
};
const rodrigo: Avaliacao = {
  nome: "Rodrigo R.",
  nota: 5,
  texto:
    "Excelente profissional, muito conhecimento e comprometimento com o que faz! Indico muito os serviços deste profissional.",
};
const luciano: Avaliacao = {
  nome: "Luciano P.",
  nota: 5,
  texto: "Ótimo profissional. Muito responsável e cumpre com o combinado.",
};
const alexandre: Avaliacao = {
  nome: "Alexandre Z.",
  nota: 5,
  texto: "Excelente profissional, competente e preço justo!",
};

export const avaliacoesCameras = [sergio, ane, lucille];
export const avaliacoesCerca = [lucille, michele, rodrigo];
export const avaliacoesExtras = [luciano, alexandre];
