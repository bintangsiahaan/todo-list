import React from 'react'
import Icon from '../ui/Icon'
import * as Lucide from 'lucide-react'

type Props = Readonly<{
  title: string
  value: React.ReactNode
  iconName: keyof typeof Lucide
  iconBg?: string
}>

export default function StatsCard({ title, value, iconName, iconBg = 'bg-sky-500' }: Props) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm flex items-center gap-4">
  <div className={`p-3 rounded-md ${iconBg} text-white flex items-center justify-center`}> 
  <Icon name={iconName} className="h-5 w-5" />
      </div>
      <div>
        <div className="text-sm text-slate-500">{title}</div>
        <div className="text-2xl font-semibold">{value}</div>
      </div>
    </div>
  )
}
