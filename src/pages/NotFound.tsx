import { LinkButton } from '../components/ui'
export default function NotFound() {
  return (
    <div className="grid min-h-[70vh] place-items-center px-5 pt-24 text-center">
      <div>
        <p className="grad-text font-display text-8xl font-extrabold">404</p>
        <h1 className="mt-2 text-3xl font-bold text-night">We could not find that page</h1>
        <div className="mt-6 flex justify-center gap-3"><LinkButton to="/">Go home</LinkButton><LinkButton to="/courses" variant="outline">Browse courses</LinkButton></div>
      </div>
    </div>
  )
}
