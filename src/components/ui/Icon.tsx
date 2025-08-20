import React from 'react'
import * as Lucide from 'lucide-react'

type IconProps = React.ComponentProps<typeof Lucide.Activity> & {
  name: keyof typeof Lucide
}

type LucideComponent = React.ComponentType<React.ComponentProps<typeof Lucide.Activity>>

export default function Icon({ name, ...rest }: IconProps) {
  const lookup = (Lucide as unknown) as Record<string, LucideComponent>
  const Component = lookup[name as string] ?? Lucide.Activity
  return <Component {...(rest as React.ComponentProps<typeof Lucide.Activity>)} />
}
