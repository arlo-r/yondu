import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface Option {
  value: string;
  label: string;
}

interface AppSelectProps {
  options: Option[];
  value: string | null;
  onValueChange: (value: string | null) => void;
  placeholder?: string;
  className?: string;
}

export function AppSelect({
  options,
  value,
  onValueChange,
  placeholder,
  className,
}: AppSelectProps) {
  return (
    <Select
      items={options}
      value={value ?? undefined}
      onValueChange={onValueChange}
    >
      <SelectTrigger className={cn("w-full", className)}>
        <div className="grid max-w-fit overflow-hidden">
          <SelectValue placeholder={placeholder} />
        </div>
      </SelectTrigger>
      <SelectPopup>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            <div className="grid max-w-fit overflow-hidden">{option.label}</div>
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  );
}
