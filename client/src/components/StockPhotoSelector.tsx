import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Check, Loader2 } from "lucide-react";

interface StockPhoto {
  id: string;
  urls: {
    raw: string;
    regular: string;
    small: string;
    thumb: string;
  };
  alt_description: string;
  user: {
    name: string;
    username: string;
  };
}

interface StockPhotoSelectorProps {
  onSelect: (photoUrl: string) => void;
  selectedUrl?: string;
}

export function StockPhotoSelector({ onSelect, selectedUrl }: StockPhotoSelectorProps) {
  const [query, setQuery] = useState("");
  const [photos, setPhotos] = useState<StockPhoto[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const searchPhotos = async () => {
    if (!query.trim()) return;
    
    setIsLoading(true);
    setError(null);
    setHasSearched(true);
    
    try {
      const response = await fetch(`/api/stock-photos/search?query=${encodeURIComponent(query)}`, {
        credentials: "include",
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to search photos");
      }
      
      const data = await response.json();
      setPhotos(data.results || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to search photos");
      setPhotos([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      searchPhotos();
    }
  };

  const handleSelectPhoto = (photo: StockPhoto) => {
    onSelect(photo.urls.regular);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Search for photos (e.g., technology, office, nature)"
          data-testid="input-stock-photo-search"
        />
        <Button 
          type="button" 
          onClick={searchPhotos} 
          disabled={isLoading || !query.trim()}
          size="default"
          data-testid="button-search-stock-photos"
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Search className="h-4 w-4" />
          )}
        </Button>
      </div>

      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}

      {!hasSearched && (
        <p className="text-sm text-muted-foreground">
          Search for free stock photos from Unsplash
        </p>
      )}

      {hasSearched && photos.length === 0 && !isLoading && !error && (
        <p className="text-sm text-muted-foreground">
          No photos found. Try a different search term.
        </p>
      )}

      {photos.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-80 overflow-y-auto">
          {photos.map((photo) => {
            const isSelected = selectedUrl === photo.urls.regular;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => handleSelectPhoto(photo)}
                className={`relative aspect-video rounded-md overflow-hidden border-2 transition-all hover-elevate ${
                  isSelected ? "border-primary ring-2 ring-primary/20" : "border-transparent"
                }`}
                data-testid={`button-select-photo-${photo.id}`}
              >
                <img
                  src={photo.urls.small}
                  alt={photo.alt_description || "Stock photo"}
                  className="w-full h-full object-cover"
                />
                {isSelected && (
                  <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                    <div className="bg-primary text-primary-foreground rounded-full p-1">
                      <Check className="h-4 w-4" />
                    </div>
                  </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                  <p className="text-xs text-white truncate">
                    by {photo.user.name}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      <p className="text-xs text-muted-foreground">
        Photos by <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer" className="underline">Unsplash</a>
      </p>
    </div>
  );
}
