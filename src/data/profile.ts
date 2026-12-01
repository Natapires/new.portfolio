export const profile = {
  name: "Natã Pires",
  handle: "natapires",
  role: "Desenvolvedor de software",
  location: "Brasil",
  email: "pires.nata1998@gmail.com",
  github: "https://github.com/Natapires",
  linkedin: "https://www.linkedin.com/in/natapiresferreira/",
  whatsapp: "5511961659045",
  resume: "/curriculo-nata-pires.pdf",
  intro:
    "Hoje trabalho com implantação de sistemas Protheus e desenvolvimento em AdvPL. Também crio projetos web e busco novos desafios em engenharia de software e backend com .NET.",
  about: [
    "Minha jornada na programação começou em 2020. Desde então, venho explorando diferentes áreas da tecnologia, de infraestrutura e DevOps ao desenvolvimento de sistemas e soluções web.",
    "Atualmente trabalho na TOTVS com sistemas Protheus: análise de necessidades, implantação e customizações em AdvPL. Fora do trabalho, faço projetos freelance e aprofundo meus conhecimentos em C# e .NET.",
    "Gosto de entender o problema antes de pensar na solução. Isso vale tanto para um sistema interno quanto para o site de um negócio que precisa se apresentar melhor na internet.",
  ],
  status: [
    { key: "atuação", value: "Analista Técnico Protheus @ TOTVS" },
    { key: "buscando", value: "engenharia de software, web e backend .NET" },
    { key: "freelance", value: "sites, landing pages e microsistemas sob medida" },
  ],
  skills: {
    backend: ["C#", ".NET", "AdvPL", "Python", "SQL Server"],
    frontend: ["JavaScript", "HTML", "CSS", "Astro"],
    infra: ["AWS", "Docker", "CI/CD"],
    erp: ["Protheus", "iPaaS"],
  } as Record<string, string[]>,
};
