import { Search01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type { ComponentProps } from "react"
import { Input } from "@/components/ui/input"

type SearchInputProps = Omit<ComponentProps<typeof Input>, "id" | "type"> & {
  id: string
  label: string
}

export function SearchInput({ id, label, ...props }: SearchInputProps) {
  return (
    <div className="search-field" role="search" aria-label={label}>
      <label className="sr-only" htmlFor={id}>{label}</label>
      <HugeiconsIcon icon={Search01Icon} size={20} aria-hidden="true" />
      <Input {...props} id={id} type="search" />
    </div>
  )
}
