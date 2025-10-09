import { Pagination } from "../Pagination";
import { useState } from "react";

export default function PaginationExample() {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-4">
      <p className="text-center text-muted-foreground">
        Current Page: <span className="font-semibold text-foreground">{currentPage}</span>
      </p>
      <Pagination
        currentPage={currentPage}
        totalPages={10}
        onPageChange={(page) => {
          setCurrentPage(page);
          console.log("Page changed to:", page);
        }}
      />
    </div>
  );
}
