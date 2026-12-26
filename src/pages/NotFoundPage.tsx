import { Link } from 'react-router-dom'
import { Seo } from '../components/ui/Seo'

export function NotFoundPage() {
  return (
    <section className="container not-found">
      <Seo
        title="Page Not Found | Akash Medicals Demo — Gorakhpur"
        description="The requested page was not found on the Akash Medicals pharmacy demo website."
      />
      <span className="eyebrow">404</span>
      <h1>Page not found</h1>
      <p>This demo route does not exist. Head back to the Akash Medicals home page.</p>
      <Link className="btn btn-primary" to="/">
        Back to home
      </Link>
    </section>
  )
}
