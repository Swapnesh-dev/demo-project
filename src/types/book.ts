export interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  publishedYear: number;
  status: 'Available' | 'Issued';
  description?: string;
  coverImage?: string;
}

export interface BookFormData {
  title: string;
  author: string;
  genre: string;
  publishedYear: number;
  status: 'Available' | 'Issued';
  description?: string;
}

export interface BookFilters {
  search: string;
  genre: string;
  status: string;
}

export interface PaginationInfo {
  page: number;
  totalPages: number;
  totalBooks: number;
  booksPerPage: number;
}

export const GENRES = [
  'Fiction',
  'Non-Fiction',
  'Mystery',
  'Romance',
  'Science Fiction',
  'Fantasy',
  'Biography',
  'History',
  'Self-Help',
  'Business',
  'Technology',
  'Art & Design'
];

export const BOOK_STATUS = {
  AVAILABLE: 'Available' as const,
  ISSUED: 'Issued' as const
};