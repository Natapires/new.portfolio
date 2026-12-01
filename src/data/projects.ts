export interface Project {
  slug: string;
  title: string;
  kind: "Freelance" | "Estudo";
  description: string;
  /** Resultado em uma frase: o que o projeto entrega. */
  result: string;
  image: string;
  imageAlt: string;
  /** Qual parte da imagem aparece no card (ex.: prints altos mostram o topo). */
  imagePosition?: string;
  tags: string[];
  links: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    slug: "dra-beatriz-cardoso",
    title: "Dra. Beatriz Cardoso",
    kind: "Freelance",
    result: "Agendamento, pedidos e loja em um único link.",
    description:
      "Página direta para reunir links de agendamento, pedidos e loja, facilitando o contato dos pacientes com a profissional.",
    image: "/images/projetodrabeatriz.png",
    imageAlt: "Página de links da Dra. Beatriz Cardoso, com opções de agendamento e contato",
    tags: ["Web", "Landing page"],
    links: [{ label: "ver site", href: "https://drabeatrizcardoso.vercel.app/" }],
  },
  {
    slug: "sabrina-duarte",
    title: "Landing page Sabrina Duarte",
    kind: "Freelance",
    result: "Serviços, valores e agendamento direto pelo WhatsApp.",
    description:
      "Landing page da nail designer Sabrina Duarte, com serviços, tabela de valores, galeria de inspirações e agendamento pelo WhatsApp.",
    image: "/images/sabrinaduarte.png",
    imageAlt: "Imagem de apresentação da landing page Sabrina Duarte",
    imagePosition: "top",
    tags: ["Web", "Landing page"],
    links: [{ label: "ver site", href: "https://sabrinaduarte.vercel.app/" }],
  },
  {
    slug: "plann-er-api",
    title: "Plann.er API",
    kind: "Estudo",
    result: "CRUD completo de viagens e reservas.",
    description:
      "API de gerenciamento de viagens, com operações para criar, consultar, atualizar e excluir reservas.",
    image: "/images/projetoapi.png",
    imageAlt: "Documentação da API Plann.er com endpoints de viagens",
    tags: ["API", "Backend"],
    links: [{ label: "ver código", href: "https://github.com/Natapires/Plann.er" }],
  },
  {
    slug: "gerenciador-ambientes",
    title: "Gerenciador de clientes e ambientes",
    kind: "Freelance",
    result: "Clientes e ambientes DEV, HML e PRD em um só painel.",
    description:
      "Painel para organizar clientes e seus ambientes de desenvolvimento, homologação e produção, com tarefas, acessos e tickets por ambiente.",
    image: "/images/gerenciador-clientes-ambientes.jpg",
    imageAlt: "Painel para gerenciar clientes e seus ambientes de DEV, HML e PRD",
    tags: ["Gestão", "Painel web"],
    links: [],
  },
];
