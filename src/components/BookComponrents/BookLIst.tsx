import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BookOpen,
  Search,
  Info,
  Plus,
  LayoutGrid,
  TableProperties,
} from "lucide-react";
import { useBooks } from "@/hooks/UseBook";
import { booksApi } from "@/lib/apis";
import BookCardSection from "./BookCardSection";
import BookTableSection from "./BookTableSection";

interface BooksListProps {
  onEditBook?: (bookId: string) => void;
  setIsAddingBook: () => void;
}

export function BooksList({ onEditBook, setIsAddingBook }: BooksListProps) {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("createdAt:desc");
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const limit = 6;

  const { books, pagination, isLoading, error, mutate } = useBooks({
    page,
    limit,
    search: search || undefined,
    sort,
  });

  const handleDelete = async (bookId: string) => {
    try {
      await booksApi.deleteBook(bookId);
      mutate();
    } catch (error) {
      console.log(error);
    }
  };

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1); // Reset to first page when searching
  };

  const handleSort = (value: string) => {
    setSort(value);
    setPage(1);
  };

  if (error) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center text-red-500">
            Failed to load books. Please try again.
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Books Library
          </CardTitle>
          <CardDescription>
            Browse and manage your book collection
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 flex-wrap">
            <div className="relative flex-1 min-w-0">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                aria-label="Search books"
                placeholder="Search by title, author, or ISBN..."
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10 w-full"
              />
            </div>

            <div className="w-full sm:w-48 min-w-0">
              <Select value={sort} onValueChange={handleSort}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="createdAt:desc">Newest First</SelectItem>
                  <SelectItem value="createdAt:asc">Oldest First</SelectItem>
                  <SelectItem value="title:asc">Title A-Z</SelectItem>
                  <SelectItem value="title:desc">Title Z-A</SelectItem>
                  <SelectItem value="price:asc">Price Low-High</SelectItem>
                  <SelectItem value="price:desc">Price High-Low</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center rounded-lg border border-border bg-background p-1 gap-2 h-9">
              <Button
                aria-label="Grid view"
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="h-7 px-2"
              >
                <LayoutGrid className="h-3 w-3" />
              </Button>
              <Button
                aria-label="List view"
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="h-7 px-2"
              >
                <TableProperties className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div>
        <div className="flex items-center md:flex-row flex-col justify-between mb-6">
          <Badge className="hidden md:flex" variant={"destructive"}>
            <Info /> Loading may take a few seconds as the server is hosted on a
            free plan.
          </Badge>
          <Button
            onClick={() => setIsAddingBook()}
            className="flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Add Book
          </Button>
        </div>
      </div>

      {/* Books Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                  <div className="flex gap-2">
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-6 w-16" />
                  </div>
                  <div className="flex justify-between pt-4">
                    <Skeleton className="h-9 w-20" />
                    <Skeleton className="h-9 w-20" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : books.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <BookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No books found</h3>
          </CardContent>
        </Card>
      ) : (
        <>
          {viewMode === "grid" ? (
            <BookCardSection
              books={books}
              handleDelete={handleDelete}
              onEditBook={onEditBook || (() => {})}
            />
          ) : (
            <BookTableSection
              books={books}
              onEditBook={onEditBook || (() => {})}
              onDelete={handleDelete}
            />
          )}
        </>
      )}

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex justify-center items-center gap-2">
          <Button
            variant="outline"
            onClick={() => setPage(page - 1)}
            disabled={!pagination.hasPrev}
          >
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {pagination.currentPage} of {pagination.totalPages}
          </span>
          <Button
            variant="outline"
            onClick={() => setPage(page + 1)}
            disabled={!pagination.hasNext}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
