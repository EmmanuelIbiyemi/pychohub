export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  bio?: string;
  joinedAt: Date;
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  author: User;
  createdAt: Date;
  updatedAt: Date;
  tags: string[];
  likes: number;
  isLiked?: boolean;
  commentsCount: number;
}

export interface Comment {
  id: string;
  content: string;
  author: User;
  createdAt: Date;
  blogPostId: string;
  likes: number;
  isLiked?: boolean;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  coverUrl: string;
  category: string;
  rating: number;
  publishedYear: number;
  isbn: string;
}