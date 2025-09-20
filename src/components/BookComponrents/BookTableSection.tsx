import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Edit, Package, Trash2 } from "lucide-react";
import type { Book } from "@/lib/apis";

type BooksTableProps = {
  books: Book[];
  onEditBook?: (id: string) => void;
  onDelete?: (id: string) => void;
  emptyMessage?: string;
};

export default function BookTableSection({
  books,
  onEditBook,
  onDelete,
  emptyMessage = "No books found.",
}: BooksTableProps) {
  const handleDelete = (id: string) => {
    onDelete?.(id);
  };

  return (
    <div className="w-full min-w-0 max-h-[50vh] sm:max-h-[60vh] overflow-auto">

      <Table className="w-full table-fixed min-w-full md:min-w-full lg:min-w-full sm:table-fixed">
        <TableHeader>
          <TableRow>
            <TableHead className="w-2/5 min-w-[160px]">
              Title &amp; Author
            </TableHead>
            <TableHead className="w-1/6 min-w-[90px]">Published</TableHead>
            <TableHead className="w-1/6 min-w-[110px]">Availability</TableHead>
            <TableHead className="w-1/6 min-w-[110px]">Genres</TableHead>
            <TableHead className="w-1/12 min-w-[80px] text-right">
              Price
            </TableHead>
            <TableHead className="w-1/12 min-w-[80px] text-right">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {books.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={6}
                className="text-center py-6 text-sm text-muted-foreground"
              >
                {emptyMessage}
              </TableCell>
            </TableRow>
          ) : (
            books.map((book) => (
              <TableRow key={book._id} className="align-top">
                <TableCell>
                  <div className="flex flex-col min-w-0">
                    <span className="font-medium truncate max-w-[420px]">
                      {book.title}
                    </span>
                    <span className="text-sm text-muted-foreground truncate max-w-[320px]">
                      {book.author.firstName} {book.author.lastName}
                    </span>
                  </div>
                </TableCell>

                <TableCell className="text-sm text-muted-foreground truncate">
                  <span className="truncate">
                    {book.publishedYear}
                    <span className="hidden sm:inline">
                      {" "}
                      — {book.publisher}
                    </span>
                  </span>
                </TableCell>

                <TableCell>
                  <div className="flex items-center gap-2 min-w-0">
                    <Package className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm truncate max-w-[180px]">
                      {book.availability.inStock
                        ? `In Stock (${book.availability.stockCount ?? "—"})`
                        : "Out of Stock"}
                    </span>
                  </div>
                </TableCell>

                <TableCell>
                  <div className="flex flex-wrap gap-1 max-w-[150px]">
                    {book.genres.slice(0, 3).map((g) => (
                      <Badge
                        key={g}
                        variant="secondary"
                        className="text-xs truncate"
                      >
                        {g}
                      </Badge>
                    ))}
                    {book.genres.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{book.genres.length - 3}
                      </Badge>
                    )}
                  </div>
                </TableCell>

                <TableCell className="text-right font-semibold text-primary whitespace-nowrap">
                  ${book.price.toFixed(2)}
                </TableCell>

                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2 whitespace-nowrap">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onEditBook?.(book._id)}
                      className="flex items-center gap-2"
                    >
                      <Edit className="h-3 w-3" />
                    </Button>

                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          size="sm"
                          variant="destructive"
                          className="flex items-center gap-2"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </AlertDialogTrigger>

                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Book</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete "{book.title}"? This
                            action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDelete(book._id)}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
