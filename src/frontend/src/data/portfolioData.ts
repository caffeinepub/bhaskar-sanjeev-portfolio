export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  thumbnail: string;
  fullImage: string;
  technologies?: string[];
}

export const portfolioProjects: Project[] = [
  {
    id: 1,
    title: 'Modern Tech Logo',
    category: 'Logo',
    description: 'Minimalist logo design for a technology startup, featuring clean lines and modern typography.',
    thumbnail: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&h=600&fit=crop',
    fullImage: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=1200&h=800&fit=crop',
    technologies: ['Adobe Illustrator', 'Figma'],
  },
  {
    id: 2,
    title: 'Elegant Monogram',
    category: 'Logo',
    description: 'Sophisticated monogram logo for a luxury fashion brand with timeless appeal.',
    thumbnail: 'https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=800&h=600&fit=crop',
    fullImage: 'https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=1200&h=800&fit=crop',
    technologies: ['Adobe Illustrator'],
  },
  {
    id: 3,
    title: 'Creative Studio Branding',
    category: 'Branding',
    description: 'Complete brand identity system including logo, color palette, and brand guidelines.',
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
    fullImage: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&h=800&fit=crop',
    technologies: ['Adobe Illustrator', 'Photoshop', 'InDesign'],
  },
  {
    id: 4,
    title: 'Eco Brand Identity',
    category: 'Branding',
    description: 'Sustainable brand identity for an eco-friendly product line with natural aesthetics.',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&h=600&fit=crop',
    fullImage: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=1200&h=800&fit=crop',
    technologies: ['Adobe Illustrator', 'Photoshop'],
  },
  {
    id: 5,
    title: 'Music Festival Poster',
    category: 'Posters',
    description: 'Vibrant poster design for a summer music festival with bold typography and colors.',
    thumbnail: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=800&h=600&fit=crop',
    fullImage: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=1200&h=800&fit=crop',
    technologies: ['Adobe Photoshop', 'Illustrator'],
  },
  {
    id: 6,
    title: 'Art Exhibition Poster',
    category: 'Posters',
    description: 'Elegant poster design for a contemporary art exhibition with minimalist approach.',
    thumbnail: 'https://images.unsplash.com/photo-1594122230689-45899d9e6f69?w=800&h=600&fit=crop',
    fullImage: 'https://images.unsplash.com/photo-1594122230689-45899d9e6f69?w=1200&h=800&fit=crop',
    technologies: ['Adobe Photoshop', 'InDesign'],
  },
  {
    id: 7,
    title: 'Social Media Campaign',
    category: 'Social Media',
    description: 'Cohesive social media graphics series for a product launch campaign.',
    thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop',
    fullImage: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1200&h=800&fit=crop',
    technologies: ['Figma', 'Canva'],
  },
  {
    id: 8,
    title: 'Instagram Story Templates',
    category: 'Social Media',
    description: 'Engaging Instagram story templates for consistent brand presence.',
    thumbnail: 'https://images.unsplash.com/photo-1611926653458-09294b3142bf?w=800&h=600&fit=crop',
    fullImage: 'https://images.unsplash.com/photo-1611926653458-09294b3142bf?w=1200&h=800&fit=crop',
    technologies: ['Figma', 'Adobe Photoshop'],
  },
  {
    id: 9,
    title: 'Corporate Logo Design',
    category: 'Logo',
    description: 'Professional logo for a consulting firm emphasizing trust and expertise.',
    thumbnail: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=800&h=600&fit=crop',
    fullImage: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=1200&h=800&fit=crop',
    technologies: ['Adobe Illustrator'],
  },
];
