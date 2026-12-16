import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Calculator,
  Cloud,
  Network,
  ShieldCheck,
  Terminal,
  Workflow,
} from 'lucide-react';
import './CloudCatalogPage.css';
import './CloudToolsPage.css';

const cloudTools = [
  {
    title: 'AWS Pricing Calculator',
    category: 'Cost planning',
    description: 'Estimate service costs and model a planned AWS workload.',
    icon: Calculator,
    url: 'https://calculator.aws/',
  },
  {
    title: 'AWS Architecture Center',
    category: 'Architecture design',
    description: 'Browse reference architectures, diagrams, and design guidance.',
    icon: Network,
    url: 'https://aws.amazon.com/architecture/',
  },
  {
    title: 'AWS CLI',
    category: 'Command-line tools',
    description: 'Read the official guide to installing and using the AWS CLI.',
    icon: Terminal,
    url: 'https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-welcome.html',
  },
  {
    title: 'AWS CloudShell',
    category: 'Browser-based tools',
    description: 'Learn about the browser-based shell available from the AWS console.',
    icon: Cloud,
    url: 'https://docs.aws.amazon.com/cloudshell/latest/userguide/welcome.html',
  },
  {
    title: 'AWS Well-Architected Tool',
    category: 'Workload reviews',
    description: 'Review workload design using the AWS Well-Architected Framework.',
    icon: ShieldCheck,
    url: 'https://docs.aws.amazon.com/wellarchitected/latest/userguide/intro.html',
  },
  {
    title: 'AWS CloudFormation',
    category: 'Infrastructure as code',
    description: 'Explore AWS documentation for modeling and managing infrastructure.',
    icon: Workflow,
    url: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html',
  },
];

export default function CloudToolsPage() {
  return (
    <section className="ds-modules-page cloud-catalog-page cloud-tools-page">
      <header className="ds-modules-intro">
        <span className="ds-eyebrow">CLOUD COMPUTING TOOLKIT</span>
        <h1>Cloud Computing Tools</h1>
        <p>Explore official AWS tools and documentation for planning, designing, and learning about cloud workloads.</p>
      </header>
      <div className="ds-module-grid cloud-tool-grid">
        {cloudTools.map(({ title, category, description, icon: Icon, url }, index) => (
          <motion.div key={title} whileHover={{ y: -4 }} transition={{ duration: 0.17 }}>
            <a className="ds-module-card cloud-module-card cloud-tool-card" href={url} target="_blank" rel="noopener noreferrer">
              <span className="ds-module-number">TOOL {String(index + 1).padStart(2, '0')} · {category}</span>
              <span className="ds-module-icon"><Icon size={22} strokeWidth={1.8} /></span>
              <strong>{title}</strong>
              <span className="ds-module-subtitle">{description}</span>
              <span className="ds-module-open">Open official tool <ArrowUpRight size={14} /></span>
            </a>
          </motion.div>
        ))}
      </div>
      <div className="ds-module-note">
        <Cloud size={17} />
        <span>Links open official AWS tools or documentation. An AWS account may be required for some tools; this library does not connect to or provision AWS resources.</span>
      </div>
    </section>
  );
}
