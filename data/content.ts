// All portfolio content lives here. Edit this file to update the site.
// Source: resume (primary) and LinkedIn profile. Nothing here is invented.

export const profile = {
  name: "Vineeth MN",
  title: "DevOps Engineer | Cloud & Linux Infrastructure",
  statement:
    "I automate deployments and keep production systems monitored, backed up and recoverable.",
  location: "Kottayam, Kerala, India",
  email: "vineethmn18@gmail.com",
  phone: "+91 98467 06754",
  linkedin: "https://www.linkedin.com/in/vineeth-mn-b23ab227b",
  github: "https://github.com/vineeth961",
  photo: "/profile.jpg", // Put your photo at public/profile.jpg. Set to "" to hide it.
  about: [
    "I'm a DevOps Engineer with hands-on experience in Linux administration, cloud infrastructure and production support on AWS and Azure.",
    "I build CI/CD pipelines with Jenkins, Ansible and Git, automate Odoo deployments, and run monitoring, backup and incident response for live production systems.",
    "I'm RHCSA-trained, and my troubleshooting skills come from cloud support and server operations.",
  ],
  highlights: ["AWS & Azure", "Jenkins + Ansible CI/CD", "Linux & PostgreSQL ops", "Monitoring & DR"],
};

export const pipeline = [
  "git push",
  "GitHub webhook",
  "Jenkins pipeline",
  "Ansible deploy role",
  "backup",
  "health check",
  "auto rollback",
];

export type Project = {
  name: string;
  context: string;
  problem: string;
  solution: string[];
  tools?: string[];
  outcome: string;
  featured?: boolean;
  repo?: string; // GitHub repository URL
  demo?: string; // Live demo URL (optional)
};

export const projects: Project[] = [
  {
    name: "Odoo Module Deployment CI/CD Pipeline",
    context: "ZestyBeanz Technologies · live client projects",
    problem: "Odoo modules were being released to servers through manual uploads.",
    solution: [
      "Built a Jenkins pipeline, triggered by GitHub webhooks, that deploys Odoo modules from GitHub to test and live servers on every push, using an Ansible deploy role.",
      "Automated releases with backup, selective module updates, health checks and automatic rollback.",
      "Secured deployments with a least-privilege deploy account and IP-restricted SSH keys.",
      "Migrated client repositories from GitLab to GitHub and onboarded test and live Odoo servers.",
    ],
    tools: ["Jenkins", "Ansible", "GitHub", "Git", "Linux", "PostgreSQL", "Shell scripting"],
    outcome: "Manual uploads replaced by an automated, rollback-safe release process.",
    featured: true,
  },
  {
    name: "TaskFlow: AWS Three-Tier App with CI/CD",
    context: "Personal project · AWS ap-south-1",
    problem: "Deploy a web application on AWS with private networking and an automated, secure delivery pipeline.",
    solution: [
      "Defined the whole environment as Terraform: VPC with public, private-app and private-database subnets across two availability zones, route tables, security groups and a VPC endpoint for S3.",
      "Served the frontend from a private S3 bucket through CloudFront with Origin Access Control, and routed /api/* traffic to an Application Load Balancer in front of a private EC2 backend and a private RDS PostgreSQL database.",
      "Built a GitHub Actions pipeline that lints and builds the frontend, tests and packages the backend, authenticates to AWS with GitHub OIDC, deploys to S3 and invalidates CloudFront.",
      "Deployed the backend to the private instance through AWS Systems Manager and verified the live application and API after each release.",
    ],
    tools: ["Terraform", "AWS", "VPC", "ALB", "EC2", "RDS PostgreSQL", "S3", "CloudFront", "GitHub Actions", "OIDC", "SSM", "CloudWatch"],
    outcome: "A reproducible three-tier AWS environment with automated build, deploy and verification, and no long-lived AWS keys in the pipeline.",
    featured: true,
    repo: "https://github.com/vineeth961/aws-3-tier-app",
  },
  {
    name: "Wanderlust: DevSecOps on EKS",
    context: "Personal project · fork of an open-source MERN app · AWS ap-southeast-2",
    problem: "Run an end-to-end DevSecOps and GitOps delivery pipeline for a three-tier MERN application on Kubernetes.",
    solution: [
      "Adapted an open-source MERN travel blog to my own AWS account and wrote the Terraform that creates the EKS cluster and node group, ECR repositories, Jenkins master and worker machines, and scoped IAM roles.",
      "Set up a Jenkins CI pipeline with Trivy filesystem scanning, OWASP dependency checks, SonarQube analysis and quality gates, then Docker image builds pushed to ECR, using a shared Jenkins library.",
      "Set up a CD pipeline that updates the Kubernetes manifests with the new image tags and pushes them to Git, so ArgoCD can deploy to the cluster.",
    ],
    tools: ["Jenkins", "Terraform", "AWS EKS", "ECR", "Docker", "Kubernetes", "ArgoCD", "Trivy", "OWASP", "SonarQube", "Prometheus", "Grafana"],
    outcome: "An end-to-end CI, security-scan and GitOps flow from commit to Kubernetes, with the infrastructure created and destroyed by Terraform.",
    repo: "https://github.com/vineeth961/Wanderlust-project",
  },
  {
    name: "Backup & Monitoring Stack",
    context: "ZestyBeanz Technologies · production systems",
    problem: "Production systems needed coverage so problems surface before users notice them.",
    solution: [
      "Built the backup and monitoring stack covering all production systems.",
      "Configured alerts on disk, database and service issues.",
      "Run PostgreSQL backup, restore, migration and disaster-recovery procedures across production and test environments.",
    ],
    outcome: "Disk, database and service issues are flagged before users are affected.",
  },
];

// Add your GitHub projects here. Copy one block per project.
// They appear in the "More on GitHub" list under the featured projects.
export type RepoProject = {
  name: string;
  description: string;
  tools: string[];
  repo: string;
  demo?: string;
};

export const githubProjects: RepoProject[] = [
  // {
  //   name: "my-project",
  //   description: "One or two sentences on what it does.",
  //   tools: ["Docker", "Terraform"],
  //   repo: "https://github.com/your-username/my-project",
  // },
];

export type Job = {
  role: string;
  company: string;
  period: string;
  location?: string;
  bullets: string[];
};

export const experience: Job[] = [
  {
    role: "DevOps Engineer",
    company: "ZestyBeanz Technologies Pvt. Ltd.",
    period: "Jan 2026 – Present",
    location: "Trivandrum, Kerala",
    bullets: [
      "Administer Linux servers across production, staging and development environments on cloud and on-premises infrastructure.",
      "Troubleshoot live Linux, PostgreSQL, Nginx and SSL/TLS issues and restore service without external escalation.",
      "Provision and configure cloud servers on multiple platforms to project requirements, and advise clients on cloud cost optimization.",
      "Automate the Odoo deployment lifecycle (install, configure, upgrade, migrate) using Jenkins and Ansible CI/CD pipelines.",
      "Run PostgreSQL backup, restore, migration and disaster-recovery procedures across production and test environments.",
      "Built the backup and monitoring stack covering all production systems, with alerts on disk, database and service issues before users are affected.",
    ],
  },
  {
    role: "DevOps Intern",
    company: "Nubinix Technologies",
    period: "Oct 2025 – Dec 2025",
    location: "Kochi, Kerala",
    bullets: [
      "Monitored production and staging infrastructure with CloudWatch and Grafana, triaging alerts.",
      "Handled cloud support tickets, resolving cloud and server issues raised by clients and internal teams.",
      "Supported the DevOps team on live incident escalations and environment issues.",
      "Provisioned cloud servers for clients and prepared BOMs (bill of materials) for their requirements.",
      "Assisted with cloud cost optimization and day-to-day server support.",
    ],
  },
  {
    role: "Jr. Site Reliability Engineer",
    company: "Unilaw Technologies",
    period: "Jan 2025 – Jul 2025",
    location: "Infopark, Kochi",
    bullets: [
      "Completed hands-on training across DNS, FTP, mail server, web server and relational database administration.",
      "Deployed and containerized services on Azure and AWS using Docker, gaining production-level exposure to both platforms.",
      "Built the team's first dashboards and alerts in ELK, Grafana and Prometheus.",
    ],
  },
  {
    role: "Senior Assistant",
    company: "Manappuram Finance Limited",
    period: "Feb 2021 – Apr 2024",
    location: "Erattupetta, Kerala",
    bullets: [
      "Led a team of 7 and kept records and reporting compliant over a three-year tenure, with no policy violations flagged.",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "CI/CD & IaC",
    items: ["Jenkins", "Ansible", "Terraform", "Git", "GitHub", "GitLab CI/CD", "GitHub Actions", "ArgoCD (GitOps)"],
  },
  { group: "Containers", items: ["Docker", "Docker Compose"] },
  { group: "Cloud Platforms", items: ["AWS", "Microsoft Azure", "Contabo", "DigitalOcean"] },
  {
    group: "AWS Services",
    items: ["EC2", "S3", "VPC", "IAM", "RDS", "ELB", "Auto Scaling", "Route 53", "CloudWatch", "CloudTrail", "SNS", "Lambda", "CloudFront", "DynamoDB"],
  },
  {
    group: "Azure Services",
    items: ["Virtual Machines", "Virtual Networks", "NSG", "Load Balancer", "Blob & File Storage", "DNS", "App Services", "Entra ID", "RBAC", "Azure Monitor", "Log Analytics", "Recovery Services Vault", "ARM Templates"],
  },
  { group: "Monitoring & Logging", items: ["Prometheus", "Grafana", "ELK Stack", "CloudWatch", "Sensu"] },
  {
    group: "Linux & Networking",
    items: ["Linux administration", "Nginx", "Apache", "TCP/IP", "DNS", "SSH", "FTP", "Firewalls", "SSL/TLS"],
  },
  { group: "Databases", items: ["PostgreSQL", "MySQL"] },
  { group: "Scripting & Apps", items: ["Shell scripting", "PowerShell", "Odoo"] },
];

export const education = {
  training: [
    { title: "Red Hat System Administration I & II (RH124, RH134)", org: "IPSR Solutions Ltd, Kottayam" },
    { title: "Red Hat Linux Automation with Ansible (SA III)", org: "IPSR Solutions Ltd, Kottayam · Apr – Jul 2024" },
  ],
  degree: {
    title: "Bachelor of Physics",
    org: "MG University, Kerala (St Thomas College, Palai) · 2016 – 2019",
  },
};
