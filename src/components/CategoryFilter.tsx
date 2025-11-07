import { Select } from 'antd'
import { useQuery } from '@tanstack/react-query'
import { fetchCategories } from '../api/client'

export function CategoryFilter({ value, onChange }: { value?: number; onChange: (v?: number) => void }) {
  const { data, isLoading } = useQuery({ queryKey: ['categories'], queryFn: fetchCategories })
  return (
    <Select
      style={{ minWidth: 220 }}
      placeholder="Filter by category"
      loading={isLoading}
      allowClear
      value={value}
      onChange={(v) => onChange(v)}
      options={(data ?? []).map((c: any) => ({ label: c.name, value: c.id }))}
    />
  )
}
