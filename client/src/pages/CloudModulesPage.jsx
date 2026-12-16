import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Cloud, Code2, Database, Network, ShieldCheck } from 'lucide-react';
import './CloudCatalogPage.css';

const cloudModules = [
  {
    title: 'Cloud Fundamentals',
    description: 'Cloud concepts, AWS Regions, availability zones, and shared responsibility.',
    icon: Cloud,
    url: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/introduction.html',
  },
  {
    title: 'Compute',
    description: 'Virtual machines, compute choices, and scaling workloads.',
    icon: Code2,
    url: 'https://docs.aws.amazon.com/ec2/',
  },
  {
    title: 'Storage',
    description: 'Object, block, and file storage concepts with AWS services.',
    icon: Database,
    url: 'https://docs.aws.amazon.com/s3/',
  },
  {
    title: 'Networking',
    description: 'Virtual networks, subnets, routing, and connectivity.',
    icon: Network,
    url: 'https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html',
  },
  {
    title: 'Identity & Security',
    description: 'Identity, access policies, and foundational security practices.',
    icon: ShieldCheck,
    url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html',
  },
  {
    title: 'Databases',
    description: 'Managed relational database concepts and Amazon RDS.',
    icon: Database,
    url: 'https://docs.aws.amazon.com/rds/',
  },
  {
    title: 'Serverless Computing',
    description: 'Event-driven applications and AWS Lambda fundamentals.',
    icon: Code2,
    url: 'https://docs.aws.amazon.com/lambda/latest/dg/welcome.html',
  },
  {
    title: 'Architecture & Reliability',
    description: 'Design principles for secure, reliable, and efficient workloads.',
    icon: BookOpen,
    url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html',
  },
];

export default function CloudModulesPage() {
  return (
    <section className="ds-modules-page cloud-catalog-page cloud-modules-page">
      <header className="ds-modules-intro">
        <span className="ds-eyebrow">CLOUD COMPUTING LEARNING PATH</span>
        <h1>Cloud Computing Modules</h1>
        <p>Explore core cloud topics through official AWS learning references.</p>
      </header>
      <div className="ds-module-grid">
        {cloudModules.map(({ title, description, icon: Icon, url }, index) => (
          <motion.div key={title} whileHover={{ y: -4 }} transition={{ duration: 0.17 }}>
            <a className="ds-module-card cloud-module-card" href={url} target="_blank" rel="noopener noreferrer">
              <span className="ds-module-number">MODULE {String(index + 1).padStart(2, '0')}</span>
              <span className="ds-module-icon"><Icon size={22} strokeWidth={1.8} /></span>
              <strong>{title}</strong>
              <span className="ds-module-subtitle">{description}</span>
              <span className="ds-module-open">Open official guide <ArrowUpRight size={14} /></span>
            </a>
          </motion.div>
        ))}
      </div>
      <div className="ds-module-note">
        <BookOpen size={17} />
        <span>Each module opens official AWS documentation in a new tab.</span>
      </div>
    </section>
  );
}
