import { ProjectItem } from '../types/roadmap';

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-systems-portfolio',
    title: 'Project 1: Systems Portfolio & API Client Hub',
    status: 'in_progress',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'GitHub Actions'],
    summary:
      'Live systems engineering portfolio and interactive API client hub deployed on Vercel with automated GitHub Actions CI/CD. Implements typed API contract enforcement, AbortController request cancellation, 4 UI states (loading, success, error, empty), and client-side JWT handling.',
    githubUrl: 'https://github.com/BrianC0des/internship-roadmap',
    deployedUrl: 'https://internship-roadmap-web.vercel.app',
    nodeIds: ['react', 'typescript', 'rest-apis', 'cicd-pipelines'],
    requirementIds: ['hennge-stack', 'hennge-fullstack', 'hennge-cicd-iac', 'mercari-backend-frontend', 'mercari-product'],
  },
  {
    id: 'proj-sentinel-core',
    title: 'Flagship Part 1: Sentinel Identity Engine & Core API',
    status: 'planned',
    stack: ['Go', 'FastAPI', 'Amazon DynamoDB', 'PostgreSQL', 'React', 'JWT'],
    summary:
      'Hybrid Go token verification microservice + FastAPI user management API. Implements single-table DynamoDB for sessions and token stores, PostgreSQL for relational user profiles with ACID transactions, and an administrative React dashboard.',
    nodeIds: ['go-lang', 'rest-apis', 'sql-postgres', 'dynamodb-nosql', 'python-fastapi', 'react'],
    requirementIds: ['hennge-stack', 'hennge-fullstack', 'mercari-backend-frontend', 'mercari-sql'],
  },
  {
    id: 'proj-sentinel-vpc',
    title: 'Flagship Part 2: Multi-Container Sentinel Stack on AWS VPC',
    status: 'planned',
    stack: ['Docker', 'AWS VPC', 'AWS ECS', 'AWS SQS', 'Redis', 'GitHub Actions'],
    summary:
      'Production containerized microservice topology deployed inside isolated AWS VPC private subnets. Features multi-stage Go scratch/alpine builds (<20MB), async SQS audit logging with dead-letter queue (DLQ), Redis caching, and automated container image publishing to ECR.',
    nodeIds: ['docker', 'aws-cloud', 'distributed-systems', 'cicd-pipelines'],
    requirementIds: ['hennge-aws', 'hennge-docker', 'hennge-distributed', 'hennge-cicd-iac', 'mercari-cloud', 'mercari-microservices'],
  },
  {
    id: 'proj-sentinel-terraform',
    title: 'Flagship Part 3: 100% Terraform Cloud Deploy & IaC Stack',
    status: 'planned',
    stack: ['Terraform', 'HCL', 'AWS ECS Fargate', 'Application Load Balancer', 'DynamoDB Lock', 'S3 Backend'],
    summary:
      'Declarative Infrastructure as Code defining reusable modules for custom VPC, ECS Fargate services, Application Load Balancers, and S3 remote state with DynamoDB state locking. Delivers 100% zero-manual-touch cloud provisioning.',
    nodeIds: ['iac-terraform', 'aws-cloud', 'japan-career-prep'],
    requirementIds: ['hennge-aws', 'hennge-cicd-iac'],
  },
  {
    id: 'proj-totp-engine',
    title: 'RFC 6238 TOTP Cryptographic Engine (Admission Gate)',
    status: 'planned',
    stack: ['Go', 'Crypto / HMAC-SHA1', 'Bitwise Math'],
    summary:
      'Zero-AI, zero-dependency handcrafted cryptographic TOTP algorithm implementing RFC 6238 and RFC 4226 in under 80 lines of Go. Features 30-second time steps, big-endian network byte packing, dynamic truncation (hash[19] & 0x0F), and bitwise masking (& 0x7FFFFFFF) passing RFC test vectors.',
    nodeIds: ['go-lang', 'japan-career-prep', 'coding-challenges'],
    requirementIds: ['hennge-stack', 'hennge-japan'],
  },
];
