"use client";

import React from "react";
import { ChevronsUpDown, X } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
//   CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

/**
 * Option object shape for the dropdown
 */
export type Option = {
  /** Machine-readable value */
  value: string;
  /** Human-readable label */
  label: string;
};

export interface MultiSelectProps {
  /** Full list of selectable items */
  options: Option[];
  /** Currently selected option values */
  value: string[];
  /** Callback fired whenever selection changes */
  onChange: (values: string[]) => void;
  /** Placeholder text shown when nothing is selected */
  placeholder?: string;
  /** Disable interaction */
  disabled?: boolean;
  /** Max dropdown height (px) before scrolling) */
  listHeight?: number;
}

/**
 * Multi-select dropdown with search, built from shadcn/ui primitives.
 *
 * Features:
 *  • Searchable list (Command component)
 *  • Keyboard navigation & type-ahead
 *  • Popover positioning (Radix Popover)
 *  • Selected items rendered as badges inside trigger
 *  • Clear-all button
 */
export const MultiSelect = React.forwardRef<HTMLButtonElement, MultiSelectProps>(
  (
    {
      options,
      value,
      onChange,
      placeholder = "Select…",
      disabled = false,
      listHeight = 224,
    },
    ref,
  ) => {
    const [open, setOpen] = React.useState(false);

    /** Toggle value in/out of the selection list */
    const toggleValue = (val: string) => {
      const next = value.includes(val)
        ? value.filter((v) => v !== val)
        : [...value, val];
      onChange(next);
    };

    const clearAll = (e: React.MouseEvent) => {
      e.stopPropagation();
      onChange([]);
    };

    return (
      <Popover open={open} onOpenChange={setOpen} modal>
        <PopoverTrigger asChild>
          <Button
            ref={ref}
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className={cn(
              "min-h-10 w-full justify-between overflow-hidden", // allow badge wrap
              disabled && "opacity-50 pointer-events-none",
            )}
          >
            <div className="flex flex-wrap items-center gap-1 text-left">
              {value.length ? (
                options
                  .filter((o) => value.includes(o.value))
                  .map((o) => (
                    <Badge key={o.value} variant="secondary" className="max-w-[10rem] truncate">
                      {o.label}
                    </Badge>
                  ))
              ) : (
                <span className="text-muted-foreground">{placeholder}</span>
              )}
            </div>
            {value.length ? (
              <Button
                variant="ghost"
                size="icon"
                onClick={clearAll}
                className="ml-auto h-6 w-6 shrink-0"
              >
                <X className="h-4 w-4" />
              </Button>
            ) : (
              <ChevronsUpDown className="ml-auto h-4 w-4 opacity-50 shrink-0" />
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="p-0 w-100">
          <Command>
            {/* <CommandInput placeholder="Search…" /> */}
            <CommandList>
              <CommandEmpty>No options found.</CommandEmpty>
              <ScrollArea style={{ maxHeight: listHeight }}>
                <CommandGroup>
                  {options.map((o) => {
                    const isSelected = value.includes(o.value);
                    return (
                      <CommandItem
                        key={o.value}
                        value={o.label}
                        onSelect={() => toggleValue(o.value)}
                        className="cursor-pointer"
                      >
                        <Checkbox
                          checked={isSelected}
                          className="mr-2 pointer-events-none"
                        />
                        {o.label}
                      </CommandItem>
                    );
                  })}
                </CommandGroup>
              </ScrollArea>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    );
  },
);
MultiSelect.displayName = "MultiSelect";