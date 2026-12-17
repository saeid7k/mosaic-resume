import carceranoLogo from "@/app/assets/images/certificates/carcerano-logo.png";
import imqLogo from "@/app/assets/images/certificates/imq-logo.png";
import mftLogo from "@/app/assets/images/certificates/mft-logo.png";
import sapcoLogo from "@/app/assets/images/certificates/sapco-logo.png";
import advisorBuddyCover from "@/app/assets/images/projects/advisorbuddy.png";
import allSeasonInspectionCover from "@/app/assets/images/projects/allseasoninspection.png";
import artconsoleCover from "@/app/assets/images/projects/artconsole.png";
import caasnCover from "@/app/assets/images/projects/caasn.png";
import iranRadiatorCover from "@/app/assets/images/projects/iranradiator.png";
import moonArtCover from "@/app/assets/images/projects/moonart.png";

const RESUME = {
  about: '💻 Full-Stack Web Developer with over 10 years of experience architecting web applications. Highly proficient in the LAMP stack, PHP/Laravel, JavaScript frameworks (Next.js, React), custom WordPress, and API integrations. Complemented by DevOps expertise in Git, Linux hosting, Docker, DNS, and CDN caching to ensure secure, high-performance deployments.\n📐 Leverages a background in Mechanical Engineering (MSc) to bring a structured, cross-disciplinary approach to complex problem-solving and system deployments, bridging the gap between complex engineering workflows and robust software architecture.',
  experience: [
    {
      date: 'March 2025 - Present',
      title: 'Office Manager | Web Developer',
      company: 'All Season Inspection',
      location: 'Ontario, Canada',
      countryCode: 'CA',
      description: 'Developed ERP/CRM web applications and administered cloud-based infrastructure.'
    },
    {
      date: 'March 2017 - October 2024',
      title: 'Engineering Director',
      company: 'ESCO',
      location: 'Tehran, Iran',
      countryCode: 'IR',
      description: 'Developed customized internal ERP software to streamline operations while designing automotive tooling and fixtures using CAD.'
    },
    {
      date: 'November 2013 - March 2017',
      title: 'Mechanical Engineer',
      company: 'Lola Khodro Co.',
      location: 'Tehran, Iran',
      countryCode: 'IR',
      description: 'CAD/CAE design and development of automotive components and tooling.'
    },
  ],
  education: [
    {
      date: '2012 - 2013',
      degree: 'MSc. Mechanical Engineering',
      institution: 'Aston University',
      location: 'Birmingham, UK',
      countryCode: 'GB',
      description: 'Graduated with Distinction.\nComputational Modelling, New Product Development.'
    },
    {
      date: '2003 - 2008',
      degree: 'BSc. Mechanical Engineering',
      institution: 'Azad University',
      location: 'Abhar, Iran',
      countryCode: 'IR',
      description: 'CAD design, Programming, Automatic Control Systems.'
    }
  ],
  tech_skills: [
    'PHP',
    'Laravel',
    'HTML',
    'CSS',
    'JavaScript',
    'TypeScript',
    'React',
    'Next.js',
    'MySQL',
    'MongoDB',
    'Linux',
    'WordPress',
    'Git',
    'Docker',
  ],
  services: [
    {
      key: 'web-apps',
      title: 'SaaS & Web Apps',
      description: 'Custom full-stack platforms, client portals, and internal ERPs tailored to streamline business operations and enhance productivity.'
    },
    {
      key: 'automation',
      title: 'AI & Automation',
      description: 'LLM API integrations, event-driven business workflows, and collaborative AI agents that automate complex, repetitive operations.'
    },
    {
      key: 'websites',
      title: 'Custom Websites',
      description: 'Fast, SEO-ready marketing websites and tailored WordPress builds designed for strong brand presence and effortless content updates.'
    }
  ],
  projects: [
    {
      name: 'ArtConsole',
      cover: artconsoleCover,
      title: 'AI-Powered Gallery Management Software',
      description: 'AI-Powered and built for scale, ArtConsole is an advanced multi-tenant platform that transforms how artists and galleries manage their business. It instantly generates professional art statements and realistic virtual room mockups to help collectors visualize pieces in their space. As a complete digital hub, it effortlessly handles inventory, CRM, and automated invoicing, eliminating tedious admin work so creators can focus entirely on their art.',
      url: 'https://artconsole.io',
      github: 'https://github.com/saeid7k/artconsole',
      tech: [
        'Laravel',
        'Next.js',
        'TypeScript',
        'Ant Design',
        'Docker',
      ]
    },
    {
      name: 'AdvisorBuddy',
      cover: advisorBuddyCover,
      title: 'ERP SaaS for the Energy Sector',
      description: 'Powering operations for over 200 active enterprise users, AdvisorBuddy is a comprehensive ERP and CRM platform that automates complex energy sector auditing. It handles heavy daily workflows through seamless integrations with Stripe, QuickBooks, and geospatial APIs for map-based route optimization. To ensure precision at scale, native AI tools instantly analyze technical documents and H2K files to detect auditor errors and flag anomalies, driving massive operational efficiency.',
      url: 'https://advisorbuddy.ca',
      tech: [
        'Laravel',
        'React',
        'Tailwind',
        'Linux',
      ]
    },
    {
      name: 'CAASN',
      cover: caasnCover,
      title: 'Canadian Academy of Sports Nutrition',
      description: 'The Canadian Academy of Sports Nutrition (CAASN) is a leading institution dedicated to advancing sports nutrition education and research. The platform provides comprehensive resources, certification programs, and expert guidance to help athletes, coaches, and nutrition professionals optimize performance and health through evidence-based nutritional strategies.',
      url: 'https://caasn.com',
      tech: [
        'WordPress',
        'PHP',
        'JavaScript'
      ]
    },
    {
      name: 'MoonArt Gallery',
      cover: moonArtCover,
      title: 'Original Artworks Gallery',
      description: '',
      url: 'https://moonart.ca',
      tech: [
        'WordPress',
        'HTML',
        'CSS',
      ]
    },
    {
      name: 'All Season Inspection',
      cover: allSeasonInspectionCover,
      title: 'Toronto Energy Audit Company',
      description: 'All Season Inspection is a Toronto-based energy audit company that specializes in evaluating residential and commercial properties for energy efficiency. The platform enables clients to schedule audits, receive detailed energy reports, and access expert recommendations for reducing energy consumption and improving sustainability.',
      url: 'https://allseasoninspection.com',
      tech: [
        'WordPress',
        'PHP',
        'HTML',
        'CSS',
        'JavaScript'
      ]
    },
    {
      name: 'IRAN Radiator',
      cover: iranRadiatorCover,
      title: 'HVAC E-Commerce',
      description: 'The #1 ranked e-commerce platform for IRAN Radiator company\'s products.',
      url: 'https://iranradiatorco.com',
      tech: [
        'WordPress',
        'PHP',
        'JavaScript',
        'WooCommerce'
      ]
    }
  ],
  certificates: [
    {
      name: 'JavaScript Programming',
      issuer: 'MFT Academy',
      date: '2016',
      url: 'https://mftplus.com/lesson/6458/JavaScript-(Web-Design-III)',
      logo: mftLogo
    },
    {
      name: 'Advanced Web Design / HTML5 & CSS3',
      issuer: 'MFT Academy',
      date: '2015',
      url: 'https://mftplus.com/lesson/6456/(HTML-&-CSS-(Web-Design-I',
      logo: mftLogo
    },
    {
      name: 'Auto Industry Design & Methodology',
      issuer: 'CARCERANO',
      date: '2015',
      url: 'https://it.wikipedia.org/wiki/Carcerano_Creative_Engineering',
      logo: carceranoLogo
    },
    {
      name: 'DFMEA (Automotive)',
      issuer: 'IMQ Academy',
      date: '2010',
      url: 'https://www.imq.it/en',
      logo: imqLogo
    },
    {
      name: 'Geometric Dimensioning & Tolerances (GD&T)',
      issuer: 'SAPCO',
      date: '2006',
      url: 'https://www.linkedin.com/company/s-a-p-c-o',
      logo: sapcoLogo
    },
    {
      name: 'Panel Gauge & Fixture Design',
      issuer: 'SAPCO',
      date: '2006',
      url: 'https://www.linkedin.com/company/s-a-p-c-o',
      logo: sapcoLogo
    }
  ],
  status: {
    mode: 'open',
    message: 'Available for full-time Developer roles and custom web/AI projects',
  }
};

export default RESUME;