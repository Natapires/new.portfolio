export interface Experience {
  role: string;
  company: string;
  period: string;
  current?: boolean;
  description: string;
  tags: string[];
}

export const experience: Experience[] = [
  {
    role: "Analista Técnico Protheus",
    company: "TOTVS",
    period: "mai 2025 — atual",
    current: true,
    description:
      "Implementação e customização de sistemas ERP Protheus, com análise técnica e desenvolvimento em AdvPL para atender às necessidades dos clientes.",
    tags: ["AdvPL", "Protheus", "SQL Server", "iPaaS"],
  },
  {
    role: "DevOps Engineer Jr.",
    company: "Cloud Dog",
    period: "abr 2023 — jan 2024",
    description:
      "Pipelines de CI/CD, infraestrutura em nuvem e monitoramento de aplicações, contribuindo para a estabilidade e a escalabilidade dos serviços.",
    tags: ["AWS", "Docker", "Python"],
  },
];
