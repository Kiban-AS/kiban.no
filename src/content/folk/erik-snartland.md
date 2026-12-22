---
name: Erik Snartland
title: Plattformutvikler
photo: /images/Erik-Snartland.jpg
email: erik@kiban.no
order: 1
links:
  - { label: GitHub, url: "https://github.com/erisnar" }
  # - { label: LinkedIn, url: "https://www.linkedin.com/in/..." }

# TODO: favorites and learning are yours to pick. work = core stack from the CV.
technologies:
  favorites: []
  work: [Kubernetes, ArgoCD, Flux, Terraform, Helm, Kustomize, Ansible, HashiCorp Vault, Azure, AKS, RKE2, GitHub Actions, GitLab, Grafana, Prometheus, Loki, Mimir, Grafana Alloy, CloudNativePG]
  learning: []

projects:
  - customer: Stort norsk mediehus
    role: Driftsutvikler
    years: 2026–
    description: Drift og modernisering av en plattform for videoopptak, på en hybrid infrastruktur med on-prem Kubernetes (RKE2, Rancher) og AKS. Erik har stått for installasjon, oppgradering og feilsøking av den nye opptaksplattformen i flere datasentre, og for integrasjonen med kundens øvrige produksjonssystemer. Hos plattformteamet provisjonerte han nye Kubernetes-clustere med Terraform og ArgoCD, og automatiserte prosjekter og tilganger i ArgoCD basert på AD-grupper.
    tech: [Kubernetes, RKE2, AKS, ArgoCD, Terraform, Ansible, Salt, HashiCorp Vault, Keycloak, Grafana Alloy, Prometheus, Loki, Mimir]
  - customer: Statlig etat
    role: Plattformutvikler, dataplattform
    years: 2023–2026
    description: Utvikling og drift av en skyagnostisk dataplattform på Kubernetes, og senere en parallell plattform i Azure med Databricks og AKS. Erik drev GitLab Enterprise for over 100 brukere, med CI/CD-pipelines isolert i Podman uten privilegert tilgang. Han bygde observability på LGTM-stacken med DORA-metrikker fra Flux, ledet migreringen av produksjonsdata fra Cloudian til Dell ECS, og driftet PostgreSQL i Kubernetes med CloudNativePG.
    tech: [Kubernetes, Flux, Kustomize, Helm, Terraform, Azure, Databricks, GitLab, Ansible, Molecule, Trino, Airflow, CloudNativePG, Grafana, Loki, Tempo, Mimir]
  - customer: Stor statlig etat
    role: Plattformutvikler, skyplattform
    years: 2021–2023
    description: Standardiserte og sikre applikasjonsplattformer i Azure for etatens moderniserte løsninger. Erik implementerte Enterprise Scale etter Cloud Adoption Framework, med canary-testing av Azure Policies, RBAC og nettverksendringer uten å påvirke produksjon. Han forvaltet etatens AKS-løsning og etablerte byggpipelines med kortlevde Azure-tokens i stedet for lagrede hemmeligheter.
    tech: [Azure, AKS, Terraform, GitHub Actions, Azure Policy, Microsoft Entra ID, Kafka, GitLab]
  - customer: Stor statlig etat
    role: Plattformutvikler, sikkerhetsrådgiver og Scrum Master
    years: 2018–2021
    description: Ny informasjonsplattform for etatens kjernesystemer. Erik utviklet Terraform-moduler som resten av plattformen bygget på, drev GitLab og Terraform Enterprise for rundt 100 brukere, og etablerte en ende-til-ende livssyklus for Terraform-moduler med Packer og pipelines. Han innførte også Post Incident Reviews og en change-prosess for de kritiske fellestjenestene.
    tech: [Terraform, Terraform Enterprise, GitLab, Packer, HashiCorp Vault, Consul, Nomad, Jenkins, Prometheus, Grafana, Splunk]

# Quotes only, never phone numbers. Excerpt from a public LinkedIn recommendation
# (2026-02-03); the sentence naming the project is left out until the NDA check.
references:
  - quote: Erik keeps his eyes on the ball, he is constantly looking for improvements, learning new technology and drives development with his experience and insight - in short our "go-to-guy". I wish Erik all the best and I hope to work with him again.
    name: Anne Lee Jardstål
    role: Teamleder for plattformteamet

certifications:
  - { name: "KCSA: Kubernetes and Cloud Native Security Associate", year: 2026 }
  - { name: "KCNA: Kubernetes and Cloud Native Associate", year: 2025 }
  - { name: "CKS: Certified Kubernetes Security Specialist", year: 2025 }
  - { name: "CKA: Certified Kubernetes Administrator (første gang 2019)", year: 2024 }
  - { name: "CKAD: Certified Kubernetes Application Developer", year: 2024 }
  - { name: "HashiCorp Certified: Terraform Associate", year: 2021 }
  - { name: "AWS Certified Developer – Associate", year: 2020 }

# TODO: CV front page says master in informatics (distributed systems, NoSQL),
# the education list says this. Bachelor 2012–2018 overlaps the master; check years.
education:
  - { degree: Master i nettverk og systemadministrasjon, school: Universitetet i Oslo, years: 2016–2018 }
  - { degree: "Bachelor i informatikk: programmering og nettverk", school: Universitetet i Oslo, years: 2012–2018 }

interests: []
  # - title: Løping
  #   text: Et par setninger i første person.
---

Erik er plattformutvikler og Kubestronaut, med alle de fem Kubernetes-sertifiseringene fra CNCF. Siden 2017 har han bygget og driftet plattformer for store statlige etater og et mediehus, fra Terraform-moduler og GitLab for rundt hundre brukere til Kubernetes-clustere for videoproduksjon. Han trives best tett på driften, der plattformen må tåle hverdagen og teamene skal klare seg selv når han går videre.
