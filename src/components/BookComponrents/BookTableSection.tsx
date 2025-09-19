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
    <div className="w-full overflow-x-auto">
      <Table className="min-w-[900px] table-fixed w-full">
        <TableHeader>
          <TableRow>
            <TableHead className="w-[40%]">Title & Author</TableHead>
            <TableHead>ISBN</TableHead>
            <TableHead>Published</TableHead>
            <TableHead>Availability</TableHead>
            <TableHead>Genres</TableHead>
            <TableHead className="text-right">Price</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {books.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={7}
                className="text-center py-6 text-sm text-muted-foreground"
              >
                {emptyMessage}
              </TableCell>
            </TableRow>
          ) : (
            books.map((book) => (
              <TableRow key={book._id} className="align-top">
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium line-clamp-2">
                      {book.title}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {book.author.firstName} {book.author.lastName}
                    </span>
                  </div>
                </TableCell>

                <TableCell className="text-sm text-muted-foreground">
                  {book.isbn}
                </TableCell>

                <TableCell className="text-sm text-muted-foreground">
                  {book.publishedYear}{" "}
                  <span className="hidden sm:inline">— {book.publisher}</span>
                </TableCell>

                <TableCell>
                  <div className="flex items-center gap-2">
                    <Package className="h-4 w-4 text-muted-foreground" />
                    {book.availability.inStock ? (
                      <span className="text-sm text-green-600">
                        In Stock ({book.availability.stockCount ?? "—"})
                      </span>
                    ) : (
                      <span className="text-sm text-red-600">Out of Stock</span>
                    )}
                  </div>
                </TableCell>

                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {book.genres.slice(0, 3).map((g) => (
                      <Badge key={g} variant="secondary" className="text-xs">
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

                <TableCell className="text-right font-semibold text-primary">
                  ${book.price.toFixed(2)}
                </TableCell>

                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onEditBook?.(book._id)}
                      className="flex items-center gap-2"
                    >
                      <Edit className="h-3 w-3" />
                      <span className="hidden sm:inline">Edit</span>
                    </Button>

                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          size="sm"
                          variant="destructive"
                          className="flex items-center gap-2"
                        >
                          <Trash2 className="h-3 w-3" />
                          <span className="hidden sm:inline">Delete</span>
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
