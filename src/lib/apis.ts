import type { AddBookFormData } from "@/validations/BookValidationd";


const API_BASE_URL = "https://mockserver-1mbl.onrender.com";

export interface Book extends AddBookFormData {
  _id: string;
  createdAt: string;
  updatedAt: string;
  reviews: Array<{
    userId: string;
    rating: number;
    comment: string;
    createdAt: string;
  }>;
}

export interface BooksResponse {
  data: Book[];
  meta: {
    currentPage: number;
    totalPages: number;
    totalBooks: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export interface BooksQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  genres?: string;
  sort?: string;
}

export const booksApi = {
  // Get all books with query parameters
  getBooks: async (params: BooksQueryParams = {}): Promise<BooksResponse> => {
    const searchParams = new URLSearchParams();

    if (params.page) searchParams.append("page", params.page.toString());
    if (params.limit) searchParams.append("limit", params.limit.toString());
    if (params.search) searchParams.append("search", params.search);
    if (params.genres) searchParams.append("genres", params.genres);
    if (params.sort) searchParams.append("sort", params.sort);

    const response = await fetch(`${API_BASE_URL}/books?${searchParams}`);
    if (!response.ok) {
      throw new Error("Failed to fetch books");
    }
    return response.json();
  },

  // Get single book
  getBook: async (id: string): Promise<Book> => {
    const response = await fetch(`${API_BASE_URL}/books/${id}`);
    if (!response.ok) {
      throw new Error("Failed to fetch book");
    }
    return response.json();
  },

  // Create book
  createBook: async (book: AddBookFormData): Promise<Book> => {
    const response = await fetch(`${API_BASE_URL}/books`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...book,
        reviews: [],
      }),
    });
    if (!response.ok) {
      throw new Error("Failed to create book");
    }
    return response.json();
  },

  // Update book
  updateBook: async (
    id: string,
    book: Partial<AddBookFormData>
  ): Promise<Book> => {
    const response = await fetch(`${API_BASE_URL}/books/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(book),
    });
    if (!response.ok) {
      throw new Error("Failed to update book");
    }
    return response.json();
  },

  // Delete book
  deleteBook: async (id: string): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/books/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error("Failed to delete book");
    }
  },

  // Health check
  healthCheck: async (): Promise<{ ok: boolean; message: string }> => {
    const response = await fetch(`${API_BASE_URL}/`);
    if (!response.ok) {
      throw new Error("API health check failed");
    }
    return response.json();
  },
};
