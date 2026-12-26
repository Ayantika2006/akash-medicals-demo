import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export interface BreadcrumbItem {
  label: string
  to?: string
}

interface PageHeaderProps {
  eyebrow: string
  title: string
  description: string
  badges?: ReactNode
  breadcrumb?: BreadcrumbItem[]
}

export function PageHeader({
  eyebrow,
  title,
  description,
  badges,
  breadcrumb,
}: PageHeaderProps) {
  return (
    <section className="page-header">
      <div className="container">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol>
              {breadcrumb.map((item, index) => (
                <li key={`${item.label}-${index}`}>
                  {item.to ? (
                    <Link to={item.to}>{item.label}</Link>
                  ) : (
                    <span aria-current="page">{item.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
        {badges && <div className="page-header__badges">{badges}</div>}
      </div>
    </section>
  )
}
