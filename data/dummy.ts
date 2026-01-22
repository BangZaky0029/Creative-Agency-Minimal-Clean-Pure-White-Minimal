
export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  image: string;
}

export interface ProcessStep {
  id: number;
  step: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  image: string;
}

export const siteData = {
  hero: {
    title: "We craft digital experiences that matter.",
    subtitle: "A boutique creative agency focused on minimalist design and functional excellence for ambitious brands.",
    cta: "Start a Project",
    secondaryCta: "View Portfolio"
  },
  about: {
    badge: "Who We Are",
    title: "Minimalism is not a lack of something, it's the perfect amount of it.",
    description: "Since 2018, we have helped over 50+ brands find their visual voice. We believe in clarity, purpose, and the power of refined aesthetics. Our approach is deeply rooted in understanding your core values and translating them into a timeless digital presence.",
    stats: [
      { label: "Years Experience", value: "6+" },
      { label: "Projects Done", value: "120+" },
      { label: "Happy Clients", value: "50+" }
    ]
  },
  services: [
    {
      id: 1,
      title: "Visual Identity",
      description: "Crafting cohesive brand systems that resonate and endure in a crowded marketplace.",
      icon: "✦"
    },
    {
      id: 2,
      title: "Digital Design",
      description: "User-centric interfaces that blend aesthetic beauty with seamless functionality.",
      icon: "✧"
    },
    {
      id: 3,
      title: "Web Strategy",
      description: "Positioning your brand for success with data-driven insights and creative storytelling.",
      icon: "❂"
    }
  ],
  portfolio: [
    {
      id: 1,
      title: "Ethos Minimal Store",
      category: "E-Commerce",
      image: "https://picsum.photos/800/600?random=1"
    },
    {
      id: 2,
      title: "Nexus Architecture",
      category: "Portfolio",
      image: "https://picsum.photos/800/600?random=2"
    },
    {
      id: 3,
      title: "Aura Skincare",
      category: "Branding",
      image: "https://picsum.photos/800/600?random=3"
    },
    {
      id: 4,
      title: "Loom Magazine",
      category: "Editorial",
      image: "https://picsum.photos/800/600?random=4"
    }
  ],
  process: [
    {
      id: 1,
      step: "01",
      title: "Discovery",
      description: "We dive deep into your brand, goals, and audience to build a solid foundation."
    },
    {
      id: 2,
      step: "02",
      title: "Curation",
      description: "We select only the best ideas and refine them into a cohesive design direction."
    },
    {
      id: 3,
      step: "03",
      title: "Execution",
      description: "Bringing the vision to life with precision, detail, and pixel-perfect quality."
    }
  ],
  testimonials: [
    {
      id: 1,
      name: "Sarah Jenkins",
      role: "Founder of Ethos",
      content: "The team at Lumina transformed our brand from cluttered to clear. Their eye for detail is unmatched.",
      image: "https://picsum.photos/100/100?random=10"
    },
    {
      id: 2,
      name: "Marcus Thorne",
      role: "Marketing Director",
      content: "Exceptional quality and professional workflow. They delivered beyond our expectations.",
      image: "https://picsum.photos/100/100?random=11"
    }
  ],
  cta: {
    title: "Ready to redefine your digital presence?",
    description: "Let's collaborate on something extraordinary. Our team is ready to bring your vision to life.",
    buttonText: "Get in Touch"
  },
  footer: {
    logo: "LUMINA",
    copyright: "© 2024 Lumina Creative Agency. All rights reserved.",
    links: [
      { name: "Instagram", url: "#" },
      { name: "Behance", url: "#" },
      { name: "Twitter", url: "#" },
      { name: "Dribbble", url: "#" }
    ],
    address: "Jakarta, Indonesia"
  }
};
