import { CanvasElement } from '@/components/editor/types';

export interface CanvasTemplate {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: string;
  elements: Omit<CanvasElement, 'id'>[];
}

export const canvasTemplates: CanvasTemplate[] = [
  {
    id: 'blank',
    title: 'Blank Canvas',
    category: 'Basic',
    description: 'Start from scratch with an empty canvas',
    icon: '📄',
    elements: [],
  },
  {
    id: 'presentation-title',
    title: 'Presentation Slide',
    category: 'Presentation',
    description: 'A title slide layout for presentations',
    icon: '📊',
    elements: [
      { type: 'rectangle', x: 0, y: 0, width: 816, height: 1056, fill: '#1a1a2e' },
      { type: 'text', x: 80, y: 320, text: 'Your Presentation Title', fontSize: 52, fontFamily: 'Poppins', fill: '#ffffff', width: 656 },
      { type: 'text', x: 80, y: 420, text: 'Subtitle goes here — add your tagline or description', fontSize: 22, fontFamily: 'Poppins', fill: '#a78bfa', width: 656 },
      { type: 'rectangle', x: 80, y: 500, width: 120, height: 4, fill: '#7c3aed' },
      { type: 'text', x: 80, y: 540, text: 'By Your Name  •  2026', fontSize: 16, fontFamily: 'Poppins', fill: '#6b7280', width: 400 },
    ],
  },
  {
    id: 'social-post',
    title: 'Social Media Post',
    category: 'Social',
    description: 'Instagram-style square post',
    icon: '📱',
    elements: [
      { type: 'rectangle', x: 108, y: 128, width: 600, height: 600, fill: '#7c3aed', opacity: 1 },
      { type: 'text', x: 158, y: 340, text: 'YOUR MESSAGE\nHERE', fontSize: 48, fontFamily: 'Poppins', fill: '#ffffff', width: 500 },
      { type: 'circle', x: 408, y: 640, radius: 30, fill: '#fbbf24' },
      { type: 'text', x: 158, y: 680, text: '@yourbrand', fontSize: 18, fontFamily: 'Poppins', fill: '#e5e7eb', width: 300 },
    ],
  },
  {
    id: 'business-card',
    title: 'Business Card',
    category: 'Business',
    description: 'Professional business card layout',
    icon: '💼',
    elements: [
      { type: 'rectangle', x: 108, y: 328, width: 600, height: 350, fill: '#ffffff', stroke: '#e5e7eb', strokeWidth: 1 },
      { type: 'rectangle', x: 108, y: 328, width: 8, height: 350, fill: '#7c3aed' },
      { type: 'text', x: 148, y: 368, text: 'John Doe', fontSize: 28, fontFamily: 'Poppins', fill: '#1a1a2e', width: 400 },
      { type: 'text', x: 148, y: 410, text: 'Senior Designer', fontSize: 16, fontFamily: 'Poppins', fill: '#7c3aed', width: 400 },
      { type: 'line', x: 0, y: 0, points: [148, 460, 500, 460], stroke: '#e5e7eb', strokeWidth: 1 },
      { type: 'text', x: 148, y: 480, text: '📧  john@company.com\n📞  +1 (555) 123-4567\n🌐  www.johndoe.com', fontSize: 14, fontFamily: 'Poppins', fill: '#6b7280', width: 400 },
    ],
  },
  {
    id: 'poster',
    title: 'Event Poster',
    category: 'Marketing',
    description: 'Bold event poster with gradient',
    icon: '🎪',
    elements: [
      { type: 'rectangle', x: 0, y: 0, width: 816, height: 1056, fill: '#0f172a' },
      { type: 'circle', x: 408, y: 250, radius: 120, fill: '#7c3aed', opacity: 0.3 },
      { type: 'circle', x: 300, y: 350, radius: 80, fill: '#3b82f6', opacity: 0.2 },
      { type: 'text', x: 80, y: 400, text: 'DESIGN\nCONFERENCE\n2026', fontSize: 64, fontFamily: 'Poppins', fill: '#ffffff', width: 656 },
      { type: 'rectangle', x: 80, y: 660, width: 200, height: 4, fill: '#7c3aed' },
      { type: 'text', x: 80, y: 690, text: 'March 15-17, 2026\nSan Francisco, CA', fontSize: 20, fontFamily: 'Poppins', fill: '#94a3b8', width: 656 },
      { type: 'rectangle', x: 80, y: 780, width: 180, height: 50, fill: '#7c3aed' },
      { type: 'text', x: 100, y: 793, text: 'Register Now', fontSize: 18, fontFamily: 'Poppins', fill: '#ffffff', width: 160 },
    ],
  },
  {
    id: 'resume-header',
    title: 'Resume Header',
    category: 'Personal',
    description: 'Clean resume top section',
    icon: '📋',
    elements: [
      { type: 'rectangle', x: 0, y: 0, width: 816, height: 200, fill: '#1a1a2e' },
      { type: 'text', x: 60, y: 50, text: 'JANE SMITH', fontSize: 42, fontFamily: 'Poppins', fill: '#ffffff', width: 700 },
      { type: 'text', x: 60, y: 110, text: 'UX Designer & Creative Director', fontSize: 18, fontFamily: 'Poppins', fill: '#a78bfa', width: 700 },
      { type: 'text', x: 60, y: 150, text: 'jane@email.com  •  (555) 987-6543  •  New York, NY', fontSize: 13, fontFamily: 'Poppins', fill: '#94a3b8', width: 700 },
      { type: 'text', x: 60, y: 230, text: 'Professional Summary', fontSize: 22, fontFamily: 'Poppins', fill: '#1a1a2e', width: 700 },
      { type: 'rectangle', x: 60, y: 265, width: 80, height: 3, fill: '#7c3aed' },
      { type: 'text', x: 60, y: 285, text: 'Creative and detail-oriented UX designer with 8+ years of experience crafting intuitive digital experiences for leading tech companies. Passionate about user research, prototyping, and design systems.', fontSize: 14, fontFamily: 'Poppins', fill: '#4b5563', width: 700 },
    ],
  },
  {
    id: 'certificate',
    title: 'Certificate',
    category: 'Formal',
    description: 'Certificate of achievement layout',
    icon: '🏆',
    elements: [
      { type: 'rectangle', x: 40, y: 40, width: 736, height: 976, fill: '#ffffff', stroke: '#7c3aed', strokeWidth: 3 },
      { type: 'rectangle', x: 55, y: 55, width: 706, height: 946, fill: 'transparent', stroke: '#e5e7eb', strokeWidth: 1 },
      { type: 'text', x: 108, y: 150, text: '🏆', fontSize: 64, fontFamily: 'Poppins', fill: '#fbbf24', width: 600 },
      { type: 'text', x: 108, y: 250, text: 'CERTIFICATE\nOF ACHIEVEMENT', fontSize: 36, fontFamily: 'Poppins', fill: '#1a1a2e', width: 600 },
      { type: 'line', x: 0, y: 0, points: [258, 370, 558, 370], stroke: '#7c3aed', strokeWidth: 2 },
      { type: 'text', x: 108, y: 400, text: 'This is to certify that', fontSize: 16, fontFamily: 'Poppins', fill: '#6b7280', width: 600 },
      { type: 'text', x: 108, y: 450, text: 'Recipient Name', fontSize: 38, fontFamily: 'Georgia', fill: '#7c3aed', width: 600 },
      { type: 'text', x: 108, y: 530, text: 'has successfully completed the requirements for\nthe program of excellence in design.', fontSize: 16, fontFamily: 'Poppins', fill: '#6b7280', width: 600 },
      { type: 'text', x: 108, y: 700, text: '_______________________\nSignature', fontSize: 14, fontFamily: 'Poppins', fill: '#1a1a2e', width: 250 },
      { type: 'text', x: 458, y: 700, text: '_______________________\nDate', fontSize: 14, fontFamily: 'Poppins', fill: '#1a1a2e', width: 250 },
    ],
  },
  {
    id: 'newsletter',
    title: 'Newsletter Header',
    category: 'Marketing',
    description: 'Email newsletter header design',
    icon: '✉️',
    elements: [
      { type: 'rectangle', x: 0, y: 0, width: 816, height: 300, fill: '#7c3aed' },
      { type: 'text', x: 60, y: 80, text: 'THE WEEKLY\nDIGEST', fontSize: 48, fontFamily: 'Poppins', fill: '#ffffff', width: 500 },
      { type: 'text', x: 60, y: 220, text: 'Your curated news, every Monday', fontSize: 16, fontFamily: 'Poppins', fill: '#ddd6fe', width: 400 },
      { type: 'circle', x: 700, y: 150, radius: 60, fill: '#fbbf24', opacity: 0.3 },
      { type: 'circle', x: 650, y: 100, radius: 30, fill: '#ffffff', opacity: 0.1 },
      { type: 'text', x: 60, y: 340, text: 'Featured Article', fontSize: 24, fontFamily: 'Poppins', fill: '#1a1a2e', width: 700 },
      { type: 'rectangle', x: 60, y: 378, width: 60, height: 3, fill: '#7c3aed' },
      { type: 'text', x: 60, y: 400, text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', fontSize: 15, fontFamily: 'Poppins', fill: '#4b5563', width: 700 },
    ],
  },
];
