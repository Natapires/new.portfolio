export const profile = {
  name: "Natã Pires",
  handle: "natapires",
  role: "Desenvolvedor de software",
  currentJob: "Analista Técnico Protheus · TOTVS",
  email: "pires.nata1998@gmail.com",
  github: "https://github.com/Natapires",
  linkedin: "https://www.linkedin.com/in/natapiresferreira/",
  whatsapp: "5511961659045",
  resume: "/curriculo-nata-pires.pdf",
  photo: "/images/Nata.png",

  headline: "Transformo processos de negócio em sistemas e sites que funcionam.",
  intro:
    "Trabalho com ERP Protheus e AdvPL na TOTVS e crio projetos web sob medida para quem precisa se apresentar melhor na internet.",

  stats: [
    { value: "2020", label: "início na programação" },
    { value: "4", label: "projetos no portfólio" },
    { value: "2", label: "experiências em TI" },
  ],

  about: [
    "Minha jornada na programação começou em 2020. Desde então, venho explorando diferentes áreas da tecnologia, de infraestrutura e DevOps ao desenvolvimento de sistemas e soluções web.",
    "Hoje, na TOTVS, cuido de análise de necessidades, implantação e customizações em AdvPL para sistemas Protheus. Fora do trabalho, faço projetos freelance e aprofundo C# e .NET.",
    "Gosto de entender o problema antes de pensar na solução. Isso vale tanto para um sistema interno quanto para o site de um negócio.",
  ],

  focus: [
    {
      title: "No dia a dia",
      text: "Implantação e customização de ERP Protheus, com desenvolvimento em AdvPL e consultas em SQL Server.",
    },
    {
      title: "Estudando agora",
      text: "C# e .NET, com foco em APIs e desenvolvimento backend.",
    },
    {
      title: "Freelance",
      text: "Sites, landing pages e microsistemas sob medida, do primeiro rascunho ao deploy.",
    },
  ],

  skills: {
    Backend: ["C#", ".NET", "AdvPL", "Python", "SQL Server"],
    Frontend: ["JavaScript", "HTML", "CSS", "Astro"],
    "Infra & Cloud": ["AWS", "Docker", "CI/CD"],
    ERP: ["Protheus", "iPaaS"],
  } as Record<string, string[]>,
};
