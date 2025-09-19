import { useState } from "react";

import { BooksList } from "@/components/BookComponrents/BookLIst";
import { BookEditDialog } from "@/components/BookComponrents/EditBookDialog";
import { BookAddDialog } from "@/components/BookComponrents/AddBook";

export default function Home() {
  const [editingBookId, setEditingBookId] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const [isAddingBook, setIsAddingBook] = useState(false);

  const handleEditBook = (bookId: string) => {
    setEditingBookId(bookId);
  };

  const handleEditSuccess = () => {
    setRefreshKey((prev) => prev + 1); // trigger refresh after edit
  };

  return (
    <div>
      <BookAddDialog
        open={isAddingBook}
        onOpenChange={setIsAddingBook}
        onSuccess={() => setRefreshKey((prev) => prev + 1)}
      />
      

      <BooksList
        setIsAddingBook={() => setIsAddingBook(true)}
        key={refreshKey}
        onEditBook={handleEditBook}
      />

      <BookEditDialog
        bookId={editingBookId}
        open={!!editingBookId}
        onOpenChange={(open) => !open && setEditingBookId(null)}
        onSuccess={handleEditSuccess}
      />
    </div>
  );
}
