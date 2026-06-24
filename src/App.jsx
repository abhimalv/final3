import { useEffect, useMemo, useState } from 'react'

const heroSlides = [
  {
    title: 'Bloom with Joy',
    subtitle: 'Fresh floral arrangements for every moment.',
    image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1350&q=80',
  },
  {
    title: 'Seasonal Petals',
    subtitle: 'Curated bouquets that celebrate every season.',
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1350&q=80',
  },
  {
    title: 'Blossom Your Space',
    subtitle: 'Luxury blooms handcrafted with love.',
    image: 'https://images.unsplash.com/photo-1494949649102-0d4b4ad2d1cc?auto=format&fit=crop&w=1350&q=80',
  },
]

const productCards = [
  {
    name: 'Sunrise Bouquet',
    description: 'Bright oranges and yellows for an uplifting gift.',
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Lavender Dream',
    description: 'Soft purples and whites for a calming touch.',
    image: 'https://images.unsplash.com/photo-1465188162913-8fa75b12f0d4?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Rosewood Charm',
    description: 'Romantic roses with elegant greenery.',
    image: 'https://images.unsplash.com/photo-1514986888952-8cd320577b5d?auto=format&fit=crop&w=900&q=80',
  },
]

const tips = [
  'Change water every 2 days for longer-lasting blooms.',
  'Trim stems at an angle with a sharp knife or scissors.',
  'Keep flowers out of direct sunlight and away from heat sources.',
]

function App() {
  const [heroIndex, setHeroIndex] = useState(0)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const id = setInterval(() => {
      setHeroIndex((current) => (current + 1) % heroSlides.length)
    }, 6000)
    return () => clearInterval(id)
  }, [])

  const hours = new Date().getHours()
  const greeting = useMemo(() => {
    if (hours < 12) return 'Good morning'
    if (hours < 18) return 'Good afternoon'
    return 'Good evening'
  }, [hours])

  const flowerOfDay = useMemo(() => {
    const day = new Date().getDay()
    const descriptions = [
      'Sunday’s sparkle: peonies for joyful weekends.',
      'Monday’s calm: lilies to start the week softly.',
      'Tuesday’s glow: tulips in warm tones.',
      'Wednesday’s whimsy: daisies with fresh energy.',
      'Thursday’s elegance: orchids for refined charm.',
      'Friday’s fun: sunflowers for bright adventures.',
      'Saturday’s romance: roses for unforgettable moments.',
    ]
    return descriptions[day]
  }, [])

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) {
      alert('Please fill in all fields before sending your request.')
      return
    }
    setSubmitted(true)
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">Bloomia</div>
        <nav>
          <a href="#collections">Collections</a>
          <a href="#stories">Stories</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero" style={{ backgroundImage: `url(${heroSlides[heroIndex].image})` }}>
        <div className="hero-overlay"></div>
        <div className="hero-copy">
          <div className="hero-badge">{greeting}, welcome to Bloomia</div>
          <h1>{heroSlides[heroIndex].title}</h1>
          <p>{heroSlides[heroIndex].subtitle}</p>
          <div className="hero-actions">
            <a href="#collections" className="button button-primary">
              Discover bouquets
            </a>
            <a href="#contact" className="button button-secondary">
              Request a custom design
            </a>
          </div>
        </div>
        <div className="hero-dots">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === heroIndex ? 'active' : ''}`}
              onClick={() => setHeroIndex(index)}
              aria-label={`Show slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      <main>
        <section className="feature-strip">
          <div>
            <h2>Flower of the Day</h2>
            <p>{flowerOfDay}</p>
          </div>
          <div>
            <h2>Automated care tips</h2>
            <p>{tips[new Date().getDate() % tips.length]}</p>
          </div>
        </section>

        <section id="collections" className="product-grid">
          <h2>Featured Collections</h2>
          <p>Beautiful arrangements selected to brighten every room.</p>
          <div className="cards">
            {productCards.map((item) => (
              <article key={item.name} className="card">
                <img src={item.image} alt={item.name} />
                <div className="card-body">
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <button className="button button-primary">Add to cart</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="stories" className="story-section">
          <h2>Bloom Stories</h2>
          <div className="story-grid">
            <article>
              <h3>Fast delivery</h3>
              <p>Fresh bouquets delivered same day across your city with elegant packaging.</p>
            </article>
            <article>
              <h3>Handcrafted designs</h3>
              <p>Every arrangement is composed by florists and refreshed automatically for seasonal beauty.</p>
            </article>
            <article>
              <h3>Floral subscriptions</h3>
              <p>Automate happiness with monthly blooms sent to your home or office.</p>
            </article>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="contact-intro">
            <h2>Send a floral request</h2>
            <p>Tell us your vision and we’ll craft an arrangement with care.</p>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" />
            </label>
            <label>
              Email
              <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" placeholder="you@example.com" />
            </label>
            <label>
              Message
              <textarea value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Describe your occasion" rows="4" />
            </label>
            <button type="submit" className="button button-primary">Send Request</button>
            {submitted && <p className="success-message">Thank you! Your request has been received.</p>}
          </form>
        </section>
      </main>

      <footer className="footer">
        <p>Bloomia Flowers © {new Date().getFullYear()}</p>
      </footer>
    </div>
  )
}

export default App
