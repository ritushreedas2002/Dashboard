import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type Option = {
  value: string
  label: string
}

interface DropdownProps {
  options: Option[]
  placeholder?: string
  onChange?: (value: string) => void
}

export function Dropdown({ options, placeholder = "Select an option", onChange }: DropdownProps) {
  return (
    <Select onValueChange={onChange}>
      <SelectTrigger className="w-auto rounded-full border-2 border-gray-300 shadow-sm text-sm font-bold text-gray-700 cursor-pointer">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((opt) => (
          <SelectItem key={opt.value} value={opt.value}>
            {opt.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
