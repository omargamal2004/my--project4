import React from 'react'

type Props = {
    children?: React.ReactNode
    className?: string
}

export default function Span2({ children, className}: Props) {
  return (
    <span className={className}>{children}</span>
  )
}