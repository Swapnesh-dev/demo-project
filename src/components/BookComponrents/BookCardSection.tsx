import type { Book } from '@/lib/apis';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Edit, Package, Trash2 } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';

const BookCardSection = ({
  books,
  handleDelete,
  onEditBook,
}: {
  books: Book[];
  handleDelete: (bookId: string) => Promise<void>;
  onEditBook: (bookId: string) => void;
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {books.map((book) => (
        <Card
          key={book._id}
          className="hover:shadow-lg transition-shadow w-full  p-2"
        >
          <CardHeader>
            <CardTitle className="line-clamp-2 text-base sm:text-lg">
              {book.title}
            </CardTitle>
            <CardDescription className="flex items-center gap-2 text-sm sm:text-base">
              <span>
                {book.author.firstName} {book.author.lastName}
              </span>
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-3 sm:space-y-4">
            <div className="space-y-1 sm:space-y-2">
              <p className="text-xs sm:text-sm text-muted-foreground">
                <strong>ISBN:</strong> {book.isbn}
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground">
                <strong>Published:</strong> {book.publishedYear} by{" "}
                {book.publisher}
              </p>
              <div className="flex items-center gap-2 text-xs sm:text-sm">
                <Package className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
                <span>
                  {book.availability.inStock ? (
                    <span className="text-green-600">
                      In Stock ({book.availability.stockCount})
                    </span>
                  ) : (
                    <span className="text-red-600">Out of Stock</span>
                  )}
                </span>
              </div>
              <p className="text-sm sm:text-lg font-semibold text-primary">
                ${book.price.toFixed(2)}
              </p>
            </div>

            {book.genres.length > 0 && (
              <div className="flex flex-wrap gap-1 text-xs sm:text-sm">
                {book.genres.slice(0, 3).map((genre) => (
                  <Badge
                    key={genre}
                    variant="secondary"
                    className="text-xs sm:text-sm"
                  >
                    {genre}
                  </Badge>
                ))}
                {book.genres.length > 3 && (
                  <Badge variant="outline" className="text-xs sm:text-sm">
                    +{book.genres.length - 3}
                  </Badge>
                )}
              </div>
            )}

            <div className="flex flex-col sm:flex-row justify-between pt-2 gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onEditBook?.(book._id)}
                className="flex items-center gap-2 w-full sm:w-auto"
              >
                <Edit className="h-3 w-3" />
                Edit
              </Button>

              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="destructive"
                    size="sm"
                    className="flex items-center gap-2 w-full sm:w-auto"
                  >
                    <Trash2 className="h-3 w-3" />
                    Delete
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
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default BookCardSection