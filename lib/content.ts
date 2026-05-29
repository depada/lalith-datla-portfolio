export type SkillGroup = {
  label: string;
  items: string[];
};

export type ExperienceEntry = {
  role: string;
  company: string;
  duration: string;
  summary: string;
  achievements: string[];
};

export type ProjectEntry = {
  title: string;
  problem: string;
  solution: string;
  tools: string[];
  impact: string;
};

export const profile = {
  name: "Lalith Datla",
  title: "Cloud Engineer | DevOps Engineer | AWS | Terraform | CI/CD",
  tagline: "Building secure, automated, and reliable cloud infrastructure.",
  about:
    "Cloud Engineer / DevOps Engineer with nearly 4 years of experience delivering AWS and Azure infrastructure, Terraform infrastructure-as-code, CI/CD automation, cloud security, monitoring, and production support. I focus on building environments that are easier to operate, easier to audit, and more resilient in production.",
};

export const skillGroups: SkillGroup[] = [
  { label: "Cloud Platforms", items: ["AWS", "Azure"] },
  {
    label: "Infrastructure & Automation",
    items: [
      "Terraform",
      "AWS CLI",
      "Bash",
      "GitHub Actions",
      "GitLab CI",
      "Jenkins",
    ],
  },
  {
    label: "DevOps Tools",
    items: [
      "Jenkins",
      "GitHub",
      "GitLab",
      "SonarQube",
      "ServiceNow",
      "JIRA",
      "Confluence",
    ],
  },
  {
    label: "Monitoring & Logging",
    items: ["CloudWatch", "Prometheus", "Grafana", "AppDynamics"],
  },
  {
    label: "Programming & Scripting",
    items: ["Java", "Python", "Shell Scripting", "C", "C++"],
  },
  {
    label: "Databases",
    items: ["MS SQL Server", "AWS RDS", "MongoDB", "DynamoDB"],
  },
  {
    label: "Web/API",
    items: ["REST", "SOAP", "Spring REST", "Jersey", "Postman"],
  },
];

export const experience: ExperienceEntry[] = [
  {
    role: "Consultant / Cloud Engineer",
    company: "GE HealthCare",
    duration: "June 2024 – Present",
    summary:
      "Focused on cloud infrastructure automation, secure provisioning, governance, monitoring, and production reliability for cloud-hosted workloads.",
    achievements: [
      "Automated infrastructure provisioning using Terraform and AWS, cutting deployment time by 50% and improving consistency across environments.",
      "Implemented IAM policies and role-based access controls to enforce least privilege and secure provisioning.",
      "Integrated AWS Security Hub and GuardDuty for automated threat detection and real-time security monitoring.",
      "Deployed monitoring and alerting with Prometheus, Grafana, and CloudWatch, while using CloudWatch Logs Insights to accelerate issue resolution.",
      "Maintained lifecycle policies, runbooks, and cost-usage reporting to support governance, retention, and resource optimization.",
    ],
  },
  {
    role: "Software Developer",
    company: "Chubb Limited",
    duration: "January 2022 – May 2024",
    summary:
      "Worked on CI/CD automation, release reliability, application support, and cloud-aware delivery across development and operations teams.",
    achievements: [
      "Provided L2 production support on a rotational basis and diagnosed more than 200 production issues.",
      "Created an automated testing framework integrated with Jenkins, streamlining the CI/CD pipeline and enabling weekly production releases.",
      "Implemented AppDynamics monitoring, reducing response times for critical issues by 40% and improving application stability by 20%.",
      "Analyzed and debugged complex Java code, reducing resolution time by 50%, decreasing software bugs by 15%, and lowering support tickets by 30%.",
      "Worked with AWS EC2, S3, RDS, and Lambda while coordinating deployments through Agile and CAB processes.",
    ],
  },
  {
    role: "Software Engineer",
    company: "SS Solutions",
    duration: "June 2020 – December 2020",
    summary:
      "Supported internal application engineering, integration workflows, and delivery automation with a strong focus on stability and maintainability.",
    achievements: [
      "Participated in the full SDLC for an internal web application, from requirements gathering through deployment.",
      "Used JIRA Kanban boards to manage workflows, control WIP, and support a continuous delivery environment.",
      "Integrated SonarQube to maintain code quality and enforce coding standards.",
      "Configured Apache Tomcat, Maven, Jenkins, and Git to automate builds and deployments.",
    ],
  },
];

export const projects: ProjectEntry[] = [
  {
    title: "Cloud Infrastructure Automation with Terraform and AWS",
    problem:
      "Manual environment setup created delays and made it harder to keep cloud stacks consistent.",
    solution:
      "Used Terraform and AWS automation patterns to provision repeatable infrastructure and standardize environment builds.",
    tools: ["Terraform", "AWS IAM", "EC2", "S3", "RDS", "Lambda", "AWS CLI"],
    impact:
      "Cut deployment time by 50% and improved provisioning consistency across environments.",
  },
  {
    title: "Secure AWS Account Provisioning and IAM Governance",
    problem:
      "New accounts and access paths needed stronger guardrails without slowing delivery teams down.",
    solution:
      "Applied least-privilege access, security controls, and auditable provisioning flows across account setup and IAM management.",
    tools: ["AWS IAM", "Security Hub", "GuardDuty", "CloudWatch", "Terraform"],
    impact:
      "Improved security posture through IAM policies, Security Hub, GuardDuty, and governance controls.",
  },
  {
    title:
      "CI/CD Pipeline Automation using Jenkins, GitHub Actions, and GitLab CI",
    problem:
      "Delivery pipelines varied by project and required too many manual release checks.",
    solution:
      "Standardized build, test, scan, deploy, and rollback stages across CI/CD workflows.",
    tools: ["Jenkins", "GitHub Actions", "GitLab CI", "SonarQube", "Bash"],
    impact:
      "Enabled weekly production releases and shortened deployment cycles through automation.",
  },
  {
    title:
      "Monitoring and Incident Response using Prometheus, Grafana, CloudWatch, and AppDynamics",
    problem:
      "Teams needed clearer visibility into health, alerts, and production issues.",
    solution:
      "Built dashboards and alerting workflows that made service behavior easier to see and respond to.",
    tools: ["Prometheus", "Grafana", "CloudWatch", "AppDynamics", "ServiceNow"],
    impact:
      "Reduced critical issue response times by 40% and improved application stability by 20%.",
  },
];

export const certifications = [
  "AWS Certified Solutions Architect – Associate",
  "Microsoft Certified Azure Administrator Associate",
  "CKA – Certified Kubernetes Administrator",
  "Microsoft Certified: Essentials in Generative AI",
];

export const contact = {
  email: "lalithsriramd@gmail.com",
  linkedIn: "www.linkedin.com/in/lalith-datla-358273267",
  resume: "Resume.docx",
  note: "Open to Cloud Engineer, DevOps Engineer, and Infrastructure Automation roles.",
};
