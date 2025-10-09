import { SearchBar } from "../SearchBar";
import { useState } from "react";

export default function SearchBarExample() {
  const [search, setSearch] = useState("");

  return (
    <div className="max-w-md mx-auto p-4">
      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Search posts..."
      />
      {search && (
        <p className="mt-4 text-sm text-muted-foreground">
          Searching for: {search}
        </p>
      )}
    </div>
  );
}
