"use client";

import { Search } from "lucide-react";
import { Input } from "@/src/components/ui/input";
import { cn } from "@/src/lib/utils";
import { ComponentProps, FormEvent, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface SearchInputProps extends Omit<
  ComponentProps<typeof Input>,
  "onSubmit"
> {
  wrapperClassName?: string;
  autoSubmit?: boolean;
  onSubmit?: (val: string) => void;
  defaultValue?: string;
}

export function SearchInput({
  className,
  wrapperClassName,
  autoSubmit = false,
  onSubmit,
  defaultValue = "",
  placeholder = "Search news...",
  value: controlledValue,
  onChange,
  ...props
}: SearchInputProps) {
  // Support both controlled (value + onChange) and uncontrolled (defaultValue) modes
  const isControlled = controlledValue !== undefined;
  const [internalValue, setInternalValue] = useState(
    isControlled ? String(controlledValue) : defaultValue,
  );
  const router = useRouter();

  // Sync defaultValue changes when uncontrolled
  useEffect(() => {
    if (!isControlled) {
      setInternalValue(defaultValue);
    }
  }, [defaultValue, isControlled]);

  const currentValue = isControlled ? String(controlledValue) : internalValue;

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!isControlled) {
      setInternalValue(e.target.value);
    }
    onChange?.(e);
    if (autoSubmit && onSubmit) {
      onSubmit(e.target.value);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(currentValue);
    } else if (currentValue.trim()) {
      router.push(`/news?q=${encodeURIComponent(currentValue.trim())}`);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("relative w-full", wrapperClassName)}
    >
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      <Input
        type="search"
        placeholder={placeholder}
        className={cn("pl-9 h-11 bg-background", className)}
        value={currentValue}
        onChange={handleChange}
        {...props}
      />
    </form>
  );
}
