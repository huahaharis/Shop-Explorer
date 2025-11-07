import { Input } from 'antd'

export function SearchBar({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return <Input placeholder="Search by title..." value={value} onChange={e => onChange(e.target.value)} allowClear />
}
