import { useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, X, SlidersHorizontal } from "lucide-react";
import { GENRES } from "@/types/book";
import { useIsMobile } from "@/hooks/use-mobile";

export function BookFilters() {

    
  const [localSearch, setLocalSearch] = useState<string>("");
  const [genre, setGenre] = useState<string>("");
  const [status, setStatus] = useState<string>("");
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const isMobile = useIsMobile();

  const clearFilters = () => {
    setLocalSearch("");
    setGenre("");
    setStatus("");
  };

  const hasActiveFilters = Boolean(localSearch || genre || status);
  const activeFiltersCount = [localSearch, genre, status].filter(
    Boolean
  ).length;

  const FilterControls = () => (
    <div className="space-y-4">
      {/* Genre Filter */}
      <div>
        <label className="text-sm font-medium mb-2 block">Genre</label>
        <Select
          value={genre || "all_genres"}
          onValueChange={(v) => setGenre(v === "all_genres" ? "" : v)}
        >
          <SelectTrigger>
            <SelectValue placeholder="All Genres" />
          </SelectTrigger>
          <SelectContent className="bg-background border border-border shadow-lg z-50">
            <SelectItem value="all_genres">All Genres</SelectItem>
            {GENRES.map((g) => (
              <SelectItem key={g} value={g}>
                {g}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Status Filter */}
      <div>
        <label className="text-sm font-medium mb-2 block">Status</label>
        <Select
          value={status || "all_status"}
          onValueChange={(v) => setStatus(v === "all_status" ? "" : v)}
        >
          <SelectTrigger>
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent className="bg-background border border-border shadow-lg z-50">
            <SelectItem value="all_status">All Status</SelectItem>
            <SelectItem value="Available">Available</SelectItem>
            <SelectItem value="Issued">Issued</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <Button
          variant="outline"
          onClick={() => {
            clearFilters();
            if (isMobile) setIsSheetOpen(false);
          }}
          className="w-full"
        >
          <X className="w-4 h-4 mr-2" />
          Clear All Filters
        </Button>
      )}
    </div>
  );

  if (isMobile) {
    return (
      <div className="space-y-3">
        {/* Mobile Search */}
        <form onSubmit={(e) => e.preventDefault()} className="w-full">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              type="text"
              placeholder="Search by title or author..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="pl-10 bg-card"
            />
          </div>
        </form>

        {/* Mobile Filter Button */}
        <div className="flex items-center gap-2">
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" className="relative">
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                Filters
                {hasActiveFilters && (
                  <Badge
                    variant="secondary"
                    className="ml-2 px-1.5 py-0.5 text-xs min-w-[20px] h-5"
                  >
                    {activeFiltersCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="max-h-[80vh]">
              <SheetHeader>
                <SheetTitle>Filter Books</SheetTitle>
                <SheetDescription>
                  Narrow down your search by genre and status
                </SheetDescription>
              </SheetHeader>
              <div className="mt-6">
                <FilterControls />
              </div>
            </SheetContent>
          </Sheet>

          {/* Active filters indicator for mobile */}
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-1">
              {genre && (
                <Badge variant="secondary" className="text-xs">
                  {genre}
                </Badge>
              )}
              {status && (
                <Badge variant="secondary" className="text-xs">
                  {status}
                </Badge>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Desktop Layout
  return (
    <div className="bg-card border border-border rounded-lg p-4 shadow-soft">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search */}
        <form onSubmit={(e) => e.preventDefault()} className="flex-1 min-w-0">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              type="text"
              placeholder="Search by title or author..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </form>

        {/* Genre Filter */}
        <div className="w-full lg:w-48">
          <Select
            value={genre || "all_genres"}
            onValueChange={(v) => setGenre(v === "all_genres" ? "" : v)}
          >
            <SelectTrigger>
              <SelectValue placeholder="All Genres" />
            </SelectTrigger>
            <SelectContent className="bg-background border border-border shadow-lg z-50">
              <SelectItem value="all_genres">All Genres</SelectItem>
              {GENRES.map((g) => (
                <SelectItem key={g} value={g}>
                  {g}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Status Filter */}
        <div className="w-full lg:w-40">
          <Select
            value={status || "all_status"}
            onValueChange={(v) => setStatus(v === "all_status" ? "" : v)}
          >
            <SelectTrigger>
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent className="bg-background border border-border shadow-lg z-50">
              <SelectItem value="all_status">All Status</SelectItem>
              <SelectItem value="Available">Available</SelectItem>
              <SelectItem value="Issued">Issued</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <Button
            variant="outline"
            onClick={clearFilters}
            className="whitespace-nowrap"
          >
            <X className="w-4 h-4 mr-1" />
            Clear
          </Button>
        )}
      </div>

      {/* Active filters indicator */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-border">
          <span className="text-sm text-muted-foreground flex items-center">
            <Filter className="w-3 h-3 mr-1" />
            Active filters:
          </span>
          {localSearch && (
            <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
              Search: "{localSearch}"
            </span>
          )}
          {genre && (
            <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
              Genre: {genre}
            </span>
          )}
          {status && (
            <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
              Status: {status}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
