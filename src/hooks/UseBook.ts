import { booksApi, type Book, type BooksQueryParams, type BooksResponse } from "@/lib/apis";
import useSWR from "swr";


export function useBooks(params: BooksQueryParams = {}) {
  const key = ["books", params];

  const { data, error, isLoading, mutate } = useSWR<BooksResponse>(
    key,
    () => booksApi.getBooks(params),
    {
      revalidateOnFocus: false,
      dedupingInterval: 5000,
    }
  );
//   console.log(book);

  return {
    books: data?.data || [],
    pagination: data?.meta,
    isLoading,
    error,
    mutate,
  };
}

export function useBook(id: string | null) {
  const { data, error, isLoading, mutate } = useSWR<Book>(
    id ? ["book", id] : null,
    id ? (() => booksApi.getBook(id)) : null,
    {
      revalidateOnFocus: false,
    }
  );

  return {
    book: data,
    isLoading,
    error,
    mutate,
  };
}
