import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import { gsap } from '../../lib/smooth-scroll'
import { PRODUCTS, PROP_FIRMS } from '../../lib/products'
import { getVariantId, createCheckout } from '../../lib/shopify'
import ProductImage from '../../components/ProductImage'
import Header from '../../components/Header'
import Footer from '../../components/Footer'

export const Route = createFileRoute('/prodotto/$slug')({
  component: ProductPage,
  loader: ({ params }) => {
    const product = PRODUCTS[params.slug]
    if (!product) throw notFound()
    return { product }
  },
})

function ProductPage() {
  const { product } = Route.useLoaderData()
  const [activeImg, setActiveImg] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [checkoutError, setCheckoutError] = useState<string | null>(null)
  const [form, setForm] = useState({
    firm: '',
    name: '',
    conto: '',
    message: '',
  })
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (rm) return
      gsap.from('.pp-img', { opacity: 0, scale: 0.96, duration: 0.9, ease: 'power3.out' })
      gsap.from('.pp-info > *', { opacity: 0, y: 28, stagger: 0.1, duration: 0.8, ease: 'power3.out', delay: 0.15 })
    }, heroRef)
    return () => ctx.revert()
  }, [product.slug])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setCheckoutError(null)
    try {
      const variantId = await getVariantId(product.shopifyHandle)
      if (!variantId) throw new Error('Prodotto non trovato su Shopify. Contattaci su Instagram.')
      const attributes = [
        { key: 'Prop firm', value: form.firm },
        { key: 'Nome', value: form.name },
        { key: 'Importo conto', value: form.conto },
        ...(form.message ? [{ key: 'Messaggio personalizzato', value: form.message }] : []),
      ]
      const checkoutUrl = await createCheckout(variantId, attributes)
      window.location.href = checkoutUrl
    } catch (err: any) {
      setCheckoutError(err.message ?? 'Errore imprevisto. Riprova.')
      setLoading(false)
    }
  }

  return (
    <>
      <Header />
      <main className="pt-24 pb-24">
        <div className="page-wrap">
          {/* Breadcrumb */}
          <nav className="mb-10 flex items-center gap-2 text-xs text-[var(--ink-faint)]">
            <Link to="/" className="hover:text-[var(--gold)] transition-colors">Home</Link>
            <span>/</span>
            <a href="/#collezione" className="hover:text-[var(--gold)] transition-colors">Collezione</a>
            <span>/</span>
            <span className="text-[var(--ink-soft)]">{product.name}</span>
          </nav>

          <div ref={heroRef} className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
            {/* Gallery */}
            <div className="space-y-4">
              <div className="pp-img relative aspect-[4/3] overflow-hidden rounded-3xl bg-[var(--bg-card)]">
                <ProductImage
                  src={product.images[activeImg]}
                  alt={product.name}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover transition-all duration-500"
                  showBrand={false}
                />
              </div>

              {product.images.length > 1 && (
                <div className="flex gap-3">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImg(i)}
                      className={`relative h-20 w-24 overflow-hidden rounded-xl border transition-all duration-200 ${
                        activeImg === i
                          ? 'border-[var(--gold)] shadow-[0_0_0_2px_var(--gold-soft)]'
                          : 'border-[var(--line)] opacity-60 hover:opacity-100'
                      }`}
                    >
                      <ProductImage src={img} alt="" className="h-full w-full" showBrand={false} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info + form */}
            <div className="pp-info flex flex-col gap-6">
              <div>
                <span className="kicker">{product.tag}</span>
                <h1 className="font-display mt-4 text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight tracking-tight text-[var(--ink)]">
                  {product.name}
                </h1>
                <p className="mt-2 text-lg text-[var(--ink-soft)]">{product.tagline}</p>
              </div>

              <div className="flex items-baseline gap-3">
                <span className="font-display text-3xl font-semibold text-[var(--gold)]">
                  €{product.price}
                </span>
                <span className="text-sm text-[var(--ink-faint)]">
                  {product.size} · {product.material.split('+')[0].trim()}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-[var(--ink-soft)]">{product.longDesc}</p>

              <ul className="space-y-2.5 rounded-2xl border border-[var(--line)] bg-[var(--bg-raised)] p-6">
                {product.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-[var(--ink-soft)]">
                    <span className="text-[var(--gold)]">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              {/* Customization form */}
              <div className="rounded-3xl border border-[var(--line)] bg-[var(--bg-raised)] p-7">
                <h2 className="font-display mb-5 text-lg font-semibold text-[var(--ink)]">
                  Personalizza la tua targa
                </h2>

                {submitted ? (
                  <div className="flex flex-col items-center gap-4 py-8 text-center">
                    <span className="text-3xl">🏆</span>
                    <p className="font-display text-xl font-semibold text-[var(--gold)]">
                      Ordine ricevuto!
                    </p>
                    <p className="text-sm text-[var(--ink-soft)]">
                      Ti contatteremo entro 24 ore per confermare i dettagli e procedere al pagamento.
                    </p>
                    <Link to="/" className="btn btn-ghost btn-sm mt-2">
                      Torna alla home
                    </Link>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium tracking-[0.08em] text-[var(--ink-faint)] uppercase">
                        Prop firm *
                      </label>
                      <select
                        required
                        value={form.firm}
                        onChange={e => setForm(f => ({ ...f, firm: e.target.value }))}
                        className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg-card)] px-4 py-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--gold-line)] transition-colors"
                      >
                        <option value="">Seleziona prop firm</option>
                        {PROP_FIRMS.map(f => <option key={f} value={f}>{f}</option>)}
                      </select>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-medium tracking-[0.08em] text-[var(--ink-faint)] uppercase">
                          Il tuo nome *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Marco R."
                          value={form.name}
                          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                          className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg-card)] px-4 py-3 text-sm text-[var(--ink)] placeholder-[var(--ink-faint)] outline-none focus:border-[var(--gold-line)] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-medium tracking-[0.08em] text-[var(--ink-faint)] uppercase">
                          Importo conto *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="$100,000"
                          value={form.conto}
                          onChange={e => setForm(f => ({ ...f, conto: e.target.value }))}
                          className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg-card)] px-4 py-3 text-sm text-[var(--ink)] placeholder-[var(--ink-faint)] outline-none focus:border-[var(--gold-line)] transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-medium tracking-[0.08em] text-[var(--ink-faint)] uppercase">
                        Messaggio personalizzato (opzionale)
                      </label>
                      <textarea
                        rows={2}
                        placeholder={'Es. “Il primo di tanti” — max 60 caratteri'}
                        maxLength={60}
                        value={form.message}
                        onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                        className="w-full resize-none rounded-xl border border-[var(--line)] bg-[var(--bg-card)] px-4 py-3 text-sm text-[var(--ink)] placeholder-[var(--ink-faint)] outline-none focus:border-[var(--gold-line)] transition-colors"
                      />
                    </div>

                    {checkoutError && (
                      <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-center text-sm text-red-400">
                        {checkoutError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {loading ? 'Creazione ordine...' : `Ordina ora — €${product.price}`}
                    </button>

                    <p className="text-center text-xs text-[var(--ink-faint)]">
                      Sarai reindirizzato al checkout sicuro Shopify
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
