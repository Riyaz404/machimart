'use client'

import { useMemo, useState } from 'react'
import { Anchor, ArrowRight, Check, ChevronDown, Clock3, Fish, Heart, MapPin, Menu, Minus, Plus, Search, ShieldCheck, ShoppingBag, Star, Truck, X, MessageCircle } from 'lucide-react'
import { categories, FREE_DELIVERY_THRESHOLD, PHONE_NUMBER, products, WHATSAPP_NUMBER, type Product } from '@/lib/products'

type CartItem = Product & { quantity: number }

const money = (value: number) => `₹${value.toLocaleString('en-IN')}`
const CLEANING_CUTTING_FEE = 30

export default function Page() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [category, setCategory] = useState('All')
  const [checkoutOpen, setCheckoutOpen] = useState(false)

  const filteredProducts = category === 'All' ? products : products.filter((product) => product.category === category)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const delivery = subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0 ? 0 : 49
  const total = subtotal + delivery

  const showToast = (message: string) => { setToast(message); window.setTimeout(() => setToast(''), 2200) }
  const addToCart = (product: Product) => {
    setCart((current) => current.some((item) => item.id === product.id) ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { ...product, quantity: 1 }])
    showToast(`${product.name} added to your basket`)
  }
  const updateQuantity = (id: string, amount: number) => setCart((current) => current.flatMap((item) => item.id === id ? (item.quantity + amount > 0 ? [{ ...item, quantity: item.quantity + amount }] : []) : [item]))

  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false) }

  return (
    <main className="min-h-screen bg-[#f7fafd] text-[#142b40]">
      <div className="bg-[#063b65] px-4 py-2 text-center text-xs font-medium tracking-wide text-white/90">Fresh catch, delivered same day across Hyderabad <span className="mx-2 text-white/40">·</span> Order before 11 AM</div>
      <header className="sticky top-0 z-40 border-b border-[#dcecf7] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 lg:px-8">
          <button onClick={() => scrollTo('home')} className="flex items-center gap-2.5" aria-label="Machimart home"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Frame%2016-rtCo1wdDAkErvuDvsNV2sv24rpzE9A.png" alt="Machimart logo" className="size-10 rounded-xl object-cover" /><span className="text-xl font-bold tracking-[-0.04em] text-[#063b65]">Machi<span className="text-[#0879c9]">mart</span></span></button>
          <nav className="hidden items-center gap-7 text-sm font-medium text-[#547087] lg:flex"><button onClick={() => scrollTo('home')} className="text-[#0879c9]">Home</button><button onClick={() => scrollTo('shop')}>Shop Fish</button><button onClick={() => scrollTo('categories')}>Categories</button><button onClick={() => scrollTo('about')}>About Us</button><button onClick={() => scrollTo('footer')}>Contact</button></nav>
          <div className="hidden flex-1 justify-end gap-3 sm:flex"><div className="flex w-52 items-center gap-2 rounded-full border border-[#dcecf7] bg-[#f7fafd] px-4 py-2.5 text-sm text-[#7b92a4]"><Search size={17} /><span>Search seafood</span></div><button onClick={() => setCartOpen(true)} className="relative flex size-11 items-center justify-center rounded-full border border-[#dcecf7] text-[#063b65]" aria-label="Open cart"><ShoppingBag size={19} />{cartCount > 0 && <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-[#0879c9] text-[10px] font-bold text-white">{cartCount}</span>}</button><a className="flex items-center gap-2 rounded-full bg-[#eaf5ff] px-4 py-2 text-sm font-semibold text-[#0879c9]" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp</a></div>
          <div className="flex items-center gap-2 sm:hidden"><button onClick={() => setCartOpen(true)} className="relative flex size-10 items-center justify-center rounded-full border border-[#dcecf7]" aria-label="Open cart"><ShoppingBag size={18} />{cartCount > 0 && <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-[#0879c9] text-[10px] font-bold text-white">{cartCount}</span>}</button><button onClick={() => setMenuOpen(!menuOpen)} className="flex size-10 items-center justify-center rounded-full bg-[#eaf5ff] text-[#0879c9]" aria-label="Toggle menu">{menuOpen ? <X size={21} /> : <Menu size={21} />}</button></div>
        </div>
        {menuOpen && <nav className="border-t border-[#dcecf7] bg-white px-5 py-4 sm:hidden"><div className="flex flex-col gap-4 text-sm font-semibold text-[#547087]"><button onClick={() => scrollTo('home')} className="text-left">Home</button><button onClick={() => scrollTo('shop')} className="text-left">Shop Fish</button><button onClick={() => scrollTo('categories')} className="text-left">Categories</button><button onClick={() => scrollTo('about')} className="text-left">About Us</button><button onClick={() => scrollTo('footer')} className="text-left">Contact</button></div></nav>}
      </header>

      <section id="home" className="mx-auto max-w-7xl px-5 pb-12 pt-6 lg:px-8 lg:pb-20 lg:pt-8"><div className="relative min-h-[540px] overflow-hidden rounded-[2rem] bg-[#dff1fc] lg:min-h-[590px]"><img src="/seafood-hero.png" alt="Fresh fish arranged on ice" className="absolute inset-0 size-full object-cover object-center" /><div className="absolute inset-0 bg-gradient-to-r from-[#063b65]/95 via-[#063b65]/65 to-transparent" /><div className="relative flex max-w-xl flex-col justify-center px-7 py-20 text-white sm:px-14 lg:min-h-[590px] lg:px-20"><div className="mb-6 flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold tracking-wide backdrop-blur"><span className="flex size-5 items-center justify-center rounded-full bg-[#66c8ff] text-[#063b65]"><Check size={13} strokeWidth={3} /></span> Freshness You Can Trust</div><h1 className="max-w-lg text-4xl font-bold leading-[1.08] tracking-[-0.05em] sm:text-5xl lg:text-[4.4rem]">Fresh fish.<br /><span className="text-[#8cdbff]">Fresh taste.</span><br />Delivered.</h1><p className="mt-6 max-w-md text-base leading-7 text-white/75 sm:text-lg">Responsibly sourced seafood, cleaned just the way you like it, and delivered fresh to your doorstep in Hyderabad.</p><div className="mt-8 flex flex-wrap gap-3"><button onClick={() => scrollTo('shop')} className="flex items-center gap-2 rounded-full bg-white px-5 py-3.5 text-sm font-bold text-[#063b65] transition hover:bg-[#eaf5ff]">Shop fresh fish <ArrowRight size={17} /></button><button onClick={() => scrollTo('categories')} className="rounded-full border border-white/30 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/10">Explore categories</button></div><div className="mt-10 flex items-center gap-7 text-xs text-white/70"><span className="flex items-center gap-2"><Truck size={17} className="text-[#8cdbff]" /> Same-day delivery</span><span className="flex items-center gap-2"><ShieldCheck size={17} className="text-[#8cdbff]" /> Quality assured</span></div></div></div></section>

      <section id="categories" className="mx-auto max-w-7xl px-5 pb-20 lg:px-8"><div className="mb-8 flex items-end justify-between"><div><p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#0879c9]">Shop by catch</p><h2 className="text-3xl font-bold tracking-[-0.04em] text-[#063b65] sm:text-4xl">Pick your favourite</h2></div><button onClick={() => { setCategory('All'); scrollTo('shop') }} className="hidden items-center gap-2 text-sm font-bold text-[#0879c9] sm:flex">View all <ArrowRight size={16} /></button></div><div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{categories.map((item, index) => <button key={item.name} onClick={() => { setCategory(item.name); scrollTo('shop') }} className={`group relative h-48 overflow-hidden rounded-2xl text-left ${index === 0 ? 'sm:col-span-1' : ''}`}><img src="/seafood-category.png" alt={item.name} className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-105" style={{ objectPosition: item.imagePosition }} /><div className="absolute inset-0 bg-gradient-to-t from-[#063b65]/90 via-[#063b65]/20 to-transparent" /><div className="absolute bottom-4 left-4 text-white"><p className="text-sm font-bold">{item.name}</p><p className="mt-1 text-[11px] text-white/70">{item.count}</p></div></button>)}</div></section>

      <section id="shop" className="bg-white px-5 py-20 lg:px-8"><div className="mx-auto max-w-7xl"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#0879c9]">Today&apos;s fresh catch</p><h2 className="text-3xl font-bold tracking-[-0.04em] text-[#063b65] sm:text-4xl">Straight from the coast</h2></div><div className="flex items-center gap-2 overflow-x-auto pb-1 text-sm font-semibold"><button onClick={() => setCategory('All')} className={`whitespace-nowrap rounded-full px-4 py-2 ${category === 'All' ? 'bg-[#063b65] text-white' : 'text-[#6b8396] hover:bg-[#eaf5ff]'}`}>All fish</button>{categories.map((item) => <button key={item.name} onClick={() => setCategory(item.name)} className={`whitespace-nowrap rounded-full px-4 py-2 ${category === item.name ? 'bg-[#063b65] text-white' : 'text-[#6b8396] hover:bg-[#eaf5ff]'}`}>{item.name.replace(' Fish', '')}</button>)}</div></div><div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">{filteredProducts.map((product) => <article key={product.id} className="group"><div className="relative aspect-square overflow-hidden rounded-2xl bg-[#eaf5ff]"><img src={product.image} alt={product.name} className="size-full object-contain p-2 transition duration-500 group-hover:scale-105" />{product.tag && <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-[#0879c9] backdrop-blur">{product.tag}</span>}<button className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-white/80 text-[#7890a1] backdrop-blur hover:text-[#e46b76]" aria-label={`Add ${product.name} to wishlist`}><Heart size={15} /></button></div><div className="pt-3"><div className="flex items-start justify-between gap-2"><div><h3 className="text-sm font-bold text-[#142b40]">{product.name}</h3><p className="mt-1 text-xs text-[#7b92a4]">{product.category}</p></div><span className="flex items-center gap-0.5 text-[11px] font-semibold text-[#d08b22]"><Star size={12} fill="currentColor" /> 4.8</span></div><div className="mt-3 flex items-center justify-between"><p className="text-sm font-bold text-[#063b65]">{money(product.price)} <span className="text-[11px] font-normal text-[#8ca0ae]">/ kg</span></p><button onClick={() => addToCart(product)} className="flex size-8 items-center justify-center rounded-full bg-[#eaf5ff] text-[#0879c9] transition hover:bg-[#0879c9] hover:text-white" aria-label={`Add ${product.name} to cart`}><Plus size={17} /></button></div></div></article>)}</div></div></section>

      <section id="about" className="mx-auto max-w-7xl px-5 py-20 lg:px-8"><div className="grid items-center gap-10 rounded-[2rem] bg-[#eaf5ff] p-7 sm:p-12 lg:grid-cols-[0.9fr_1.1fr] lg:p-16"><div><p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#0879c9]">Why Machimart</p><h2 className="max-w-md text-3xl font-bold leading-tight tracking-[-0.04em] text-[#063b65] sm:text-4xl">Good seafood starts with good choices.</h2><p className="mt-5 max-w-md leading-7 text-[#58778e]">From the morning auction to your kitchen, we keep the journey short, cold and careful. Every order is cleaned fresh and packed for your convenience.</p><button onClick={() => scrollTo('shop')} className="mt-7 flex items-center gap-2 rounded-full bg-[#0879c9] px-5 py-3 text-sm font-bold text-white">Discover our catch <ArrowRight size={16} /></button></div><div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-4">{[[Truck, 'Same day', 'Delivery'], [ShieldCheck, 'Quality', 'Assured'], [Clock3, 'Morning', 'Catch'], [Anchor, 'Carefully', 'Cleaned']].map(([Icon, title, sub]) => <div key={title as string} className="rounded-2xl bg-white p-4 sm:p-5"><Icon size={23} className="text-[#0879c9]" /><p className="mt-8 text-sm font-bold text-[#063b65]">{title as string}</p><p className="text-xs text-[#8ca0ae]">{sub as string}</p></div>)}</div></div></section>

      <footer id="footer" className="bg-[#063b65] px-5 pb-8 pt-14 text-white lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-xl bg-[#0879c9]"><Fish size={20} /></span>
                <span className="text-lg font-bold">Machi<span className="text-[#8cdbff]">mart</span></span>
              </div>
              <p className="mt-5 max-w-xs text-sm leading-6 text-white/60">Premium seafood, responsibly sourced and delivered fresh across Hyderabad.</p>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#8cdbff]">
                <MessageCircle size={16} /> Order on WhatsApp
              </a>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-bold">Explore</h3>
              <div className="flex flex-col gap-3 text-sm text-white/60">
                <button className="text-left hover:text-white" onClick={() => scrollTo('shop')}>Shop fish</button>
                <button className="text-left hover:text-white" onClick={() => scrollTo('categories')}>Categories</button>
                <button className="text-left hover:text-white" onClick={() => scrollTo('about')}>Our story</button>
              </div>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-bold">Delivery</h3>
              <div className="flex flex-col gap-3 text-sm text-white/60">
                <span>Same-day in Hyderabad</span>
                <span>Free over ₹{FREE_DELIVERY_THRESHOLD}</span>
                <span>Mon – Sun, 7 AM – 9 PM</span>
              </div>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-bold">Get in touch</h3>
              <div className="flex flex-col gap-3 text-sm text-white/60">
                <span className="flex items-center gap-2"><MapPin size={15} /> Hyderabad, Telangana</span>
                <a href={`tel:+91${PHONE_NUMBER}`} className="hover:text-white">+91 {PHONE_NUMBER.slice(0, 5)} {PHONE_NUMBER.slice(5)}</a>
              </div>
            </div>
          </div>
          <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
            <span>© 2025 Machimart Hyderabad. All rights reserved.</span>
            <span>Freshness, delivered with care.</span>
          </div>
        </div>
      </footer>

      {toast && <div className="fixed bottom-5 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#063b65] px-5 py-3 text-sm font-semibold text-white shadow-xl"><Check size={16} className="text-[#8cdbff]" /> {toast}</div>}
      {cartOpen && <div className="fixed inset-0 z-50"><button className="absolute inset-0 bg-[#063b65]/35 backdrop-blur-sm" onClick={() => setCartOpen(false)} aria-label="Close cart overlay" /><aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"><div className="flex items-center justify-between border-b border-[#e4eef4] px-6 py-5"><div><h2 className="text-xl font-bold text-[#063b65]">Your basket</h2><p className="mt-1 text-xs text-[#8ca0ae]">{cartCount} {cartCount === 1 ? 'item' : 'items'}</p></div><button onClick={() => setCartOpen(false)} className="flex size-9 items-center justify-center rounded-full bg-[#f2f8fc] text-[#547087]" aria-label="Close cart"><X size={18} /></button></div>{cart.length === 0 ? <div className="flex flex-1 flex-col items-center justify-center px-10 text-center"><div className="flex size-16 items-center justify-center rounded-full bg-[#eaf5ff] text-[#0879c9]"><ShoppingBag size={27} /></div><h3 className="mt-5 font-bold text-[#063b65]">Your basket is empty</h3><p className="mt-2 text-sm text-[#8ca0ae]">Add something fresh for dinner.</p><button onClick={() => setCartOpen(false)} className="mt-6 rounded-full bg-[#0879c9] px-5 py-3 text-sm font-bold text-white">Browse fresh catch</button></div> : <><div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">{cart.map((item) => <div key={item.id} className="flex gap-3"><img src={item.image} alt={item.name} className="size-16 rounded-xl bg-[#eaf5ff] object-contain p-1" /><div className="min-w-0 flex-1"><p className="font-bold text-[#142b40]">{item.name}</p><p className="mt-1 text-xs text-[#8ca0ae]">{money(item.price)} / kg</p><div className="mt-2 flex items-center justify-between"><div className="flex items-center gap-3 rounded-full bg-[#f2f8fc] px-2 py-1"><button onClick={() => updateQuantity(item.id, -1)} aria-label="Decrease quantity"><Minus size={13} /></button><span className="w-5 text-center text-xs font-bold">{item.quantity} kg</span><button onClick={() => updateQuantity(item.id, 1)} aria-label="Increase quantity"><Plus size={13} /></button></div><span className="text-sm font-bold text-[#063b65]">{money(item.price * item.quantity)}</span></div></div></div>)}</div><div className="border-t border-[#e4eef4] px-6 py-5"><div className="flex justify-between text-sm text-[#7b92a4]"><span>Subtotal</span><span>{money(subtotal)}</span></div><div className="mt-2 flex justify-between text-sm text-[#7b92a4]"><span>Delivery</span><span>{delivery === 0 ? 'Free' : money(delivery)}</span></div>{delivery > 0 && <p className="mt-3 rounded-lg bg-[#eaf5ff] px-3 py-2 text-xs text-[#0879c9]">Add {money(FREE_DELIVERY_THRESHOLD - subtotal)} more for free delivery</p>}<div className="mt-4 flex justify-between border-t border-[#e4eef4] pt-4 text-lg font-bold text-[#063b65]"><span>Total</span><span>{money(total)}</span></div><button onClick={() => { setCartOpen(false); setCheckoutOpen(true) }} className="mt-5 w-full rounded-full bg-[#0879c9] py-3.5 text-sm font-bold text-white">Continue to checkout</button></div></>}</aside></div>}
      {checkoutOpen && <Checkout total={total} cart={cart} onClose={() => setCheckoutOpen(false)} onToast={showToast} />}
    </main>
  )
}

function Checkout({ total, cart, onClose, onToast }: { total: number; cart: CartItem[]; onClose: () => void; onToast: (message: string) => void }) {
  const [form, setForm] = useState({ name: '', phone: '', address: '', area: '', city: 'Hyderabad', pincode: '', date: '', time: 'Morning (7 AM – 11 AM)', cleaning: 'Cleaned', instructions: '' })
  const set = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }))
  const cleaningCuttingFee = form.cleaning === 'Cut into pieces'
    ? CLEANING_CUTTING_FEE
    : 0
  const checkoutTotal = total + cleaningCuttingFee
  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!form.name || !form.phone || !form.address || !form.area || !form.pincode || !form.date) {
      onToast('Please fill in all required fields')
      return
    }

    const lines = cart.map((item) => `• ${item.name} — ${item.quantity} kg × ${money(item.price)} = ${money(item.quantity * item.price)}`).join('\n')
    const message = `Hello Machimart! I would like to place an order.\n\nCustomer: ${form.name}\nMobile: ${form.phone}\nAddress: ${form.address}, ${form.area}, ${form.city} - ${form.pincode}\n\nOrder:\n${lines}\n\nCleaning: ${form.cleaning}\nCleaning and cutting charge (per order when cut into pieces): ${money(cleaningCuttingFee)}\nDelivery: ${form.date}, ${form.time}\n${form.instructions ? `Instructions: ${form.instructions}\n` : ''}\nGrand total: ${money(checkoutTotal)}\n\nPlease confirm my order.`
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
    onClose()
  }
  const input = (label: string, key: keyof typeof form, required = false, placeholder = '') => <label className="block"><span className="mb-1.5 block text-xs font-bold text-[#45647a]">{label}{required && <span className="text-[#0879c9]"> *</span>}</span><input required={required} value={form[key]} onChange={(event) => set(key, event.target.value)} placeholder={placeholder} className="w-full rounded-xl border border-[#dcecf7] bg-[#fafdff] px-3.5 py-3 text-sm outline-none transition placeholder:text-[#a6b7c2] focus:border-[#0879c9] focus:ring-2 focus:ring-[#0879c9]/10" /></label>
  return (
    <div className="fixed inset-0 z-[55] overflow-y-auto bg-[#063b65]/40 p-4 backdrop-blur-sm">
      <div className="mx-auto my-4 max-w-2xl rounded-3xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#e4eef4] px-6 py-5 sm:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0879c9]">Almost there</p>
            <h2 className="mt-1 text-xl font-bold text-[#063b65]">Delivery details</h2>
          </div>
          <button onClick={onClose} className="flex size-9 items-center justify-center rounded-full bg-[#f2f8fc]" aria-label="Close checkout">
            <X size={18} />
          </button>
        </div>
        <form onSubmit={submit} className="space-y-6 px-6 py-6 sm:px-8">
          <div className="grid gap-4 sm:grid-cols-2">
            {input('Full name', 'name', true, 'Your name')}
            {input('WhatsApp / mobile number', 'phone', true, '+91 00000 00000')}
          </div>
          <div>
            <p className="mb-3 text-sm font-bold text-[#063b65]">Delivery address</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {input('House number and street', 'address', true, 'Flat, house, street')}
              {input('Area / locality', 'area', true, 'Banjara Hills')}
              {input('City', 'city', true)}
              {input('Pincode', 'pincode', true, '500034')}
            </div>
          </div>
          <div>
            <p className="mb-3 text-sm font-bold text-[#063b65]">Delivery preferences</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {input('Preferred date', 'date', true)}
              <label className="block">
                <span className="mb-1.5 block text-xs font-bold text-[#45647a]">Preferred time <span className="text-[#0879c9]">*</span></span>
                <select value={form.time} onChange={(event) => set('time', event.target.value)} className="w-full rounded-xl border border-[#dcecf7] bg-[#fafdff] px-3.5 py-3 text-sm outline-none focus:border-[#0879c9]">
                  <option>Morning (7 AM – 11 AM)</option>
                  <option>Afternoon (12 PM – 4 PM)</option>
                  <option>Evening (5 PM – 9 PM)</option>
                </select>
              </label>
            </div>
          </div>
          <div>
            <span className="mb-2 block text-xs font-bold text-[#45647a]">Cleaning preference</span>
            <div className="flex flex-wrap gap-2">
              {['Whole fish', 'Cleaned', 'Cut into pieces'].map((value) => (
                <button
                  type="button"
                  key={value}
                  onClick={() => set('cleaning', value)}
                  className={`rounded-full border px-3.5 py-2 text-xs font-semibold ${form.cleaning === value ? 'border-[#0879c9] bg-[#eaf5ff] text-[#0879c9]' : 'border-[#dcecf7] text-[#7b92a4]'}`}
                >
                  {value === 'Cut into pieces' ? `Clean & cut (+${money(CLEANING_CUTTING_FEE)} per order)` : value}
                </button>
              ))}
            </div>
          </div>
          <label className="block">
            <span className="mb-1.5 block text-xs font-bold text-[#45647a]">Additional instructions</span>
            <textarea value={form.instructions} onChange={(event) => set('instructions', event.target.value)} rows={2} placeholder="Anything we should know?" className="w-full resize-none rounded-xl border border-[#dcecf7] bg-[#fafdff] px-3.5 py-3 text-sm outline-none focus:border-[#0879c9]" />
          </label>
          <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#eaf5ff] p-4 sm:flex-row">
            <div>
              <p className="text-xs text-[#58778e]">Total to confirm on WhatsApp</p>
              <p className="mt-1 text-xl font-bold text-[#063b65]">{money(checkoutTotal)}</p>
            </div>
            <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0879c9] px-6 py-3.5 text-sm font-bold text-white sm:w-auto">
              <MessageCircle size={17} /> Place order on WhatsApp
            </button>
          </div>
          <p className="text-center text-[11px] text-[#8ca0ae]">Your order is not saved online. WhatsApp will open with a prefilled message for you to send.</p>
        </form>
      </div>
    </div>
  )
}
