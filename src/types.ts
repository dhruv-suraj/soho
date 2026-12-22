export interface Project {
  title: string;
  category: string;
  image: string;
  alt: string;
}

export interface GalleryItem {
  caption: string;
  image: string;
  alt: string;
}

export interface Service {
  title: string;
  description: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface NavLink {
  label: string;
  href: string;
}
