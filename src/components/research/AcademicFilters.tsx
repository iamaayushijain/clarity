import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Filter, X } from "lucide-react";
import { useState } from "react";

interface AcademicFiltersProps {
  onFilterChange: (filters: {
    documentType: string[];
    yearFrom: number | null;
    yearTo: number | null;
  }) => void;
}

const currentYear = new Date().getFullYear();

export function AcademicFilters({ onFilterChange }: AcademicFiltersProps) {
  const [documentTypes, setDocumentTypes] = useState<string[]>([]);
  const [yearFrom, setYearFrom] = useState<number | null>(null);
  const [yearTo, setYearTo] = useState<number | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const documentTypeOptions = [
    { value: "journal", label: "Journal Articles" },
    { value: "book", label: "Books" },
    { value: "conference", label: "Conference Papers" },
    { value: "thesis", label: "Theses" },
    { value: "report", label: "Reports" },
  ];

  const yearOptions = Array.from({ length: 50 }, (_, i) => currentYear - i);

  const toggleDocumentType = (type: string) => {
    const updated = documentTypes.includes(type)
      ? documentTypes.filter((t) => t !== type)
      : [...documentTypes, type];
    setDocumentTypes(updated);
    applyFilters(updated, yearFrom, yearTo);
  };

  const handleYearFromChange = (value: string) => {
    const year = value === "all" ? null : parseInt(value);
    setYearFrom(year);
    applyFilters(documentTypes, year, yearTo);
  };

  const handleYearToChange = (value: string) => {
    const year = value === "all" ? null : parseInt(value);
    setYearTo(year);
    applyFilters(documentTypes, yearFrom, year);
  };

  const applyFilters = (
    types: string[],
    from: number | null,
    to: number | null
  ) => {
    onFilterChange({
      documentType: types,
      yearFrom: from,
      yearTo: to,
    });
  };

  const clearFilters = () => {
    setDocumentTypes([]);
    setYearFrom(null);
    setYearTo(null);
    onFilterChange({
      documentType: [],
      yearFrom: null,
      yearTo: null,
    });
  };

  const hasActiveFilters = documentTypes.length > 0 || yearFrom || yearTo;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsOpen(!isOpen)}
          className="gap-2"
        >
          <Filter className="h-4 w-4" />
          Filters
          {hasActiveFilters && (
            <span className="ml-1 px-1.5 py-0.5 text-xs bg-primary text-primary-foreground rounded-full">
              {documentTypes.length + (yearFrom ? 1 : 0) + (yearTo ? 1 : 0)}
            </span>
          )}
        </Button>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            <X className="h-4 w-4 mr-1" />
            Clear
          </Button>
        )}
      </div>

      {isOpen && (
        <div className="rounded-lg border border-border bg-card p-4 space-y-4">
          {/* Document Type */}
          <div>
            <Label className="text-sm font-semibold mb-2 block">
              Document Type
            </Label>
            <div className="flex flex-wrap gap-2">
              {documentTypeOptions.map((option) => (
                <Button
                  key={option.value}
                  variant={
                    documentTypes.includes(option.value) ? "default" : "outline"
                  }
                  size="sm"
                  onClick={() => toggleDocumentType(option.value)}
                >
                  {option.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Year Range */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-semibold mb-2 block">
                From Year
              </Label>
              <Select
                value={yearFrom?.toString() || "all"}
                onValueChange={handleYearFromChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Any year" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any year</SelectItem>
                  {yearOptions.map((year) => (
                    <SelectItem key={year} value={year.toString()}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-sm font-semibold mb-2 block">To Year</Label>
              <Select
                value={yearTo?.toString() || "all"}
                onValueChange={handleYearToChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Any year" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any year</SelectItem>
                  {yearOptions.map((year) => (
                    <SelectItem key={year} value={year.toString()}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
