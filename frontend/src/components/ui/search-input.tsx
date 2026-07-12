"use client";

import { cn } from "@/lib/utils";
import { Search } from "lucide-react";
import { type InputHTMLAttributes, forwardRef } from "react";

interface SearchInputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: boolean;
}

const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({ className, icon = true, ...props }, ref) => {
    return (
      <div className="relative">
        {icon && (
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
        )}
        <input
          ref={ref}
          className={cn(
            "input",
            icon && "pl-10",
            className
          )}
          {...props}
        />
      </div>
    );
  }
);

SearchInput.displayName = "SearchInput";

export { SearchInput };
