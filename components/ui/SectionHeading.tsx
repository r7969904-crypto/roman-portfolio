import type { ReactNode } from 'react'

type SectionHeadingProps = {
  label: string
  title: ReactNode
  className?: string
}

export default function SectionHeading({
  label,
  title,
  className,
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <p className="num-label">{label}</p>
      <div>{title}</div>
    </div>
  )
}
