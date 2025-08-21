import React from 'react'

type Props = {
    children?: React.ReactNode
    className?: string
}

export default function Summary({ children, className}: Props) {
  return (
    <h2 className={className}>{children}</h2>
  )
}
