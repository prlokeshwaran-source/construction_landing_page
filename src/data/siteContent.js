import { useEffect, useState } from 'react';

export const CONTENT_KEY = 'apexstruct_site_content';
export const ADMIN_SESSION_KEY = 'apexstruct_admin_session';

export const defaultSiteContent = {
  about: {
    heading: 'Building With Purpose, Precision, and Pride.',
    description: 'We combine engineering expertise, modern construction methods, and experienced professionals to deliver projects that create lasting value.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85',
    highlights: ['Quality Construction', 'Experienced Professionals', 'On-Time Delivery'],
  },
  contact: {
    phone: '+91 44 4812 9000',
    email: 'hello@apexstruct.in',
    location: 'Chennai, India',
  },
  products: [
    { name: 'TMT Reinforcement Bars', category: 'Reinforcement', description: 'High-strength reinforcement steel for foundations, columns, slabs, and structural concrete work.', image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=85', alt: 'Steel fabrication work in an industrial workshop' },
    { name: 'Structural Steel Sections', category: 'Structural steel', description: 'Beams and sections for dependable framing in commercial, industrial, and infrastructure projects.', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=85', alt: 'Steel structure at an active construction site' },
    { name: 'Ready-Mix Concrete', category: 'Concrete', description: 'Project-ready concrete mixes for consistent placement across foundations and structural elements.', image: 'https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=1000&q=85', alt: 'Concrete being prepared for a construction project' },
    { name: 'Cement and Mortar', category: 'Masonry', description: 'Reliable cement and mortar options for blockwork, plastering, and general construction needs.', image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1000&q=85', alt: 'Construction materials at a building site' },
    { name: 'Facade and Cladding Systems', category: 'Building envelope', description: 'Exterior panel systems selected to support weather protection and a clean architectural finish.', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85', alt: 'Modern commercial building facade' },
  ],
  services: [
    { category: 'Commercial', title: 'Commercial Construction', description: 'Grade-A office towers, retail hubs, and corporate campuses engineered for structural longevity.', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85', alt: 'Modern commercial tower with a glass facade' },
    { category: 'Residential', title: 'Residential Construction', description: 'High-rise apartments and bespoke residential communities built with refined architectural finishes.', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85', alt: 'Contemporary residential architecture' },
    { category: 'Infrastructure', title: 'Infrastructure Development', description: 'Roads, bridges, and public infrastructure designed for dependable performance.', image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1000&q=85', alt: 'Large city infrastructure project' },
    { category: 'Renovation', title: 'Renovation & Remodeling', description: 'Modern upgrades that improve functionality, efficiency, and long-term value.', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=85', alt: 'Architectural renovation plans and materials' },
  ],
  projects: [
    { name: 'Meridian Tech Park', type: 'Commercial', location: 'Chennai, India', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85', description: 'A modern commercial campus planned for flexible workspaces, efficient building systems, and long-term growth.' },
    { name: 'Verdant Heights Residences', type: 'Residential', location: 'Bengaluru, India', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85', description: 'A residential community focused on thoughtful layouts, durable materials, and comfortable shared spaces.' },
    { name: 'Coromandel Elevated Corridor', type: 'Infrastructure', location: 'Chennai, India', image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=85', description: 'An urban infrastructure project designed to improve traffic flow and connect growing neighborhoods.' },
    { name: 'Sriperumbudur Logistics Hub', type: 'Industrial', location: 'Tamil Nadu, India', image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=85', description: 'A logistics and industrial facility designed to support dependable operations and future expansion.' },
  ],
};

export function readSiteContent() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(CONTENT_KEY) || 'null');
    return saved ? {
      ...defaultSiteContent,
      ...saved,
      about: { ...defaultSiteContent.about, ...saved.about },
      contact: { ...defaultSiteContent.contact, ...saved.contact },
      products: Array.isArray(saved.products) ? saved.products : defaultSiteContent.products,
      services: Array.isArray(saved.services) ? saved.services : defaultSiteContent.services,
      projects: Array.isArray(saved.projects) ? saved.projects : defaultSiteContent.projects,
    } : defaultSiteContent;
  } catch {
    return defaultSiteContent;
  }
}

export function saveSiteContent(content) {
  window.localStorage.setItem(CONTENT_KEY, JSON.stringify(content));
  window.dispatchEvent(new Event('apexstruct-content-change'));
}

export function useSiteContent() {
  const [content, setContent] = useState(readSiteContent);
  useEffect(() => {
    const refresh = () => setContent(readSiteContent());
    window.addEventListener('apexstruct-content-change', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('apexstruct-content-change', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);
  return content;
}
