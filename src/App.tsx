import { useState } from 'react'
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronDown,
  Star,
  Wrench,
  Paintbrush,
  Plug,
  DoorOpen,
  Hammer,
  ShieldCheck,
  Award,
  Menu,
  X,
  CheckCircle,
  Users,
} from 'lucide-react'
import './index.css'

const PHONE = '(502) 468-8337'
const PHONE_HREF = 'tel:+15024688337'
const EMAIL = 'scottshandymans1@gmail.com'
const LOCATION = 'Louisville, KY'

const services = [
  {
    icon: Wrench,
    title: 'General Repairs',
    description:
      'Faucet repairs, fixture replacements, and all types of household fixes done right the first time.',
  },
  {
    icon: Paintbrush,
    title: 'Painting & Drywall',
    description:
      'Interior and exterior painting, drywall patching, and texture matching for a flawless finish.',
  },
  {
    icon: Plug,
    title: 'Electrical & Plumbing',
    description:
      'Light fixtures, outlet installation, faucet replacement, and minor plumbing and electrical work.',
  },
  {
    icon: DoorOpen,
    title: 'Doors & Windows',
    description:
      'Door hanging, lock installation, window repairs, and weatherization for comfort and security.',
  },
  {
    icon: Hammer,
    title: 'Carpentry & Decks',
    description:
      'Custom shelving, deck repairs, fence work, trim installation, and all woodworking projects.',
  },
  {
    icon: ShieldCheck,
    title: 'Home Maintenance',
    description:
      'Seasonal maintenance, gutter cleaning, pressure washing, and preventive home care packages.',
  },
]

const testimonials = [
  {
    name: 'Karen B.',
    location: 'St. Matthews, Louisville',
    text: 'John and his team are the real deal. They replaced our deck railing, fixed three doors, and repainted the guest room — all in one afternoon. A+ rating is well earned!',
    rating: 5,
  },
  {
    name: 'Robert H.',
    location: 'Highlands, Louisville',
    text: 'I\'ve tried half a dozen handymen in Louisville. Scotts is the only one that shows up on time, every time. The quality speaks for itself. Wouldn\'t call anyone else.',
    rating: 5,
  },
  {
    name: 'Linda S.',
    location: 'Jeffersontown',
    text: 'Family-owned and it shows. They treat your home like their own. Fair prices, honest work, and John always explains everything before he starts. Highly recommend!',
    rating: 5,
  },
]

const faqs = [
  {
    q: 'What types of jobs do you handle?',
    a: 'We handle everything from small repairs like leaky faucets and squeaky doors to larger projects like deck construction, bathroom remodels, and complete interior painting. No job is too small for us!',
  },
  {
    q: 'Do you offer free estimates?',
    a: 'Yes! We provide free, no-obligation estimates for all projects. Give us a call or fill out the contact form and we\'ll schedule a convenient time to assess your needs.',
  },
  {
    q: 'What makes Scotts Handyman different?',
    a: 'We\'re family-owned with an A+ rating from the Better Business Bureau. That means we stand behind our work, communicate honestly, and treat every customer like a neighbor.',
  },
  {
    q: 'What areas do you serve?',
    a: 'We serve Louisville and all surrounding areas including St. Matthews, Jeffersontown, the Highlands, Shively, Okolona, and more. Contact us to confirm availability in your area.',
  },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 bg-red-700 rounded-lg flex items-center justify-center">
              <Wrench className="w-6 h-6 text-white" />
            </div>
            <div className="leading-tight">
              <span className="font-extrabold text-slate-900 text-lg tracking-tight">
                Scotts
              </span>
              <span className="block text-xs text-slate-600 font-medium -mt-0.5">
                Handyman Service
              </span>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {['Services', 'About', 'Testimonials', 'FAQ', 'Contact'].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-medium text-gray-600 hover:text-red-700 transition-colors"
                >
                  {item}
                </a>
              )
            )}
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2 bg-red-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-red-700 transition-colors shadow-md shadow-red-600/25"
            >
              <Phone className="w-4 h-4" />
              {PHONE}
            </a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 text-gray-600"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-fade-in">
          <div className="px-4 py-4 space-y-3">
            {['Services', 'About', 'Testimonials', 'FAQ', 'Contact'].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="block text-gray-700 font-medium py-2 hover:text-red-700"
                >
                  {item}
                </a>
              )
            )}
            <a
              href={PHONE_HREF}
              className="flex items-center justify-center gap-2 bg-red-600 text-white px-5 py-3 rounded-full font-semibold mt-2"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}

function Hero() {
  return (
    <section className="relative pt-20 md:pt-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2040%2040%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22%23ef4444%22%20fill-opacity%3D%220.15%22%20fill-rule%3D%22evenodd%22%3E%3Cpath%20d%3D%22M0%2038.59l2.83-2.83%201.41%201.41L1.41%2040H0v-1.41zM0%201.4l2.83%202.83%201.41-1.41L1.41%200H0v1.41zM38.59%2040l-2.83-2.83%201.41-1.41L40%2038.59V40h-1.41zM40%201.41l-2.83%202.83-1.41-1.41L38.59%200H40v1.41zM20%2018.6l2.83-2.83%201.41%201.41L21.41%2020l2.83%202.83-1.41%201.41L20%2021.41l-2.83%202.83-1.41-1.41L18.59%2020l-2.83-2.83%201.41-1.41L20%2018.59z%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E')]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 lg:py-40">
        <div className="max-w-3xl">
          <div className="animate-fade-in-up">
            <span className="inline-flex items-center gap-2 bg-red-500/20 text-red-300 px-4 py-1.5 rounded-full text-sm font-medium border border-red-500/30 mb-6">
              <Award className="w-4 h-4" />
              A+ BBB Rated &bull; Family Owned
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.08] tracking-tight animate-fade-in-up animation-delay-100">
            Louisville&apos;s Trusted{' '}
            <span className="text-red-400">Handyman.</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-xl leading-relaxed animate-fade-in-up animation-delay-200">
            Family-owned handyman service with A+ BBB rating. Quality
            craftsmanship and honest pricing for every home repair job.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-300">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 bg-red-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-red-500 transition-colors shadow-xl shadow-red-600/30"
            >
              <Phone className="w-5 h-5" />
              Get Free Estimate
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Our Services
              <ChevronDown className="w-5 h-5" />
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-8 text-slate-400 text-sm animate-fade-in-up animation-delay-400">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span>A+ BBB Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>Family Owned</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              <span>Free Estimates</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-red-600 font-semibold text-sm uppercase tracking-wider">
            Our Services
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Professional Handyman Solutions
          </h2>
          <p className="mt-4 text-gray-500 text-lg">
            From quick fixes to full renovations, our family team brings quality
            craftsmanship to every project in your home.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`group relative bg-gray-50 rounded-2xl p-8 hover:bg-red-50 transition-colors duration-300 border border-gray-100 hover:border-red-200 animate-fade-in-up animation-delay-${(i + 1) * 100}`}
            >
              <div className="w-14 h-14 bg-slate-100 rounded-xl flex items-center justify-center mb-5 group-hover:bg-red-100 transition-colors">
                <service.icon className="w-7 h-7 text-slate-700 group-hover:text-red-700 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-500 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <span className="text-red-600 font-semibold text-sm uppercase tracking-wider">
              About Us
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Family-Owned, Community Trusted
            </h2>
            <p className="mt-6 text-gray-600 text-lg leading-relaxed">
              Scotts Handyman Service LLC is a proud family-owned business
              serving the Louisville, Kentucky community. Led by John S. Blair,
              we&apos;ve built our reputation one satisfied customer at a time —
              earning an A+ rating from the Better Business Bureau along the way.
            </p>
            <p className="mt-4 text-gray-600 text-lg leading-relaxed">
              We believe in doing things the right way: showing up on time,
              communicating clearly, using quality materials, and standing behind
              every job. When you hire Scotts, you&apos;re hiring family — and
              we treat your home like our own.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6">
              {[
                { value: 'A+', label: 'BBB Rating' },
                { value: '500+', label: 'Jobs Done' },
                { value: '100%', label: 'Guaranteed' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl sm:text-4xl font-extrabold text-red-700">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-gray-500 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] bg-gradient-to-br from-slate-200 via-slate-300 to-red-200 rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/50">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-slate-700/60">
                  <Wrench className="w-20 h-20 mx-auto mb-4" />
                  <p className="text-lg font-semibold">Scotts Handyman</p>
                  <p className="text-sm mt-1">Louisville, KY</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-red-700" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Family Owned</div>
                  <div className="text-sm text-gray-500">Louisville, KY</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-red-600 font-semibold text-sm uppercase tracking-wider">
            Reviews
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            What Louisville Says About Us
          </h2>
          <p className="mt-4 text-gray-500 text-lg">
            Our A+ BBB rating comes from a commitment to doing every job right.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`bg-gray-50 rounded-2xl p-8 border border-gray-100 animate-scale-in animation-delay-${(i + 1) * 100}`}
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="w-5 h-5 text-amber-400 fill-amber-400"
                  />
                ))}
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="border-t border-gray-200 pt-4">
                <div className="font-semibold text-gray-900">{t.name}</div>
                <div className="text-sm text-gray-500">{t.location}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-red-600 font-semibold text-sm uppercase tracking-wider">
            FAQ
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Common Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <div
                key={i}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-gray-900 pr-4">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-gray-600 leading-relaxed animate-fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <span className="text-red-400 font-semibold text-sm uppercase tracking-wider">
              Contact Us
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
              Let&apos;s Get Your Project Started
            </h2>
            <p className="mt-4 text-slate-300 text-lg leading-relaxed">
              Call us today for a free estimate. We&apos;ll assess your needs
              and get the job done right — with the quality and care your home
              deserves.
            </p>

            <div className="mt-10 space-y-6">
              <a href={PHONE_HREF} className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-slate-700/50 rounded-xl flex items-center justify-center group-hover:bg-red-600 transition-colors">
                  <Phone className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-400">Call Us</div>
                  <div className="font-semibold text-lg">{PHONE}</div>
                </div>
              </a>

              <a href={`mailto:${EMAIL}`} className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-slate-700/50 rounded-xl flex items-center justify-center group-hover:bg-red-600 transition-colors">
                  <Mail className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-400">Email Us</div>
                  <div className="font-semibold text-lg break-all">{EMAIL}</div>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-700/50 rounded-xl flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-400">Location</div>
                  <div className="font-semibold text-lg">{LOCATION}</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-700/50 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-400">Hours</div>
                  <div className="font-semibold">Mon–Fri: 7am – 6pm</div>
                  <div className="text-sm text-slate-500">Sat: 8am – 2pm</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
            <h3 className="text-xl font-bold mb-6">Request a Free Estimate</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                window.location.href = PHONE_HREF
              }}
              className="space-y-4"
            >
              <div>
                <label htmlFor="name" className="block text-sm text-slate-300 mb-1.5">Full Name</label>
                <input id="name" type="text" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-red-400 transition-colors" placeholder="John Smith" />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm text-slate-300 mb-1.5">Phone Number</label>
                <input id="phone" type="tel" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-red-400 transition-colors" placeholder="(502) 555-0123" />
              </div>
              <div>
                <label htmlFor="service" className="block text-sm text-slate-300 mb-1.5">Service Needed</label>
                <select id="service" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-red-400 transition-colors">
                  <option value="" className="text-gray-900">Select a service</option>
                  {services.map((s) => (
                    <option key={s.title} value={s.title} className="text-gray-900">{s.title}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm text-slate-300 mb-1.5">Describe Your Project</label>
                <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-red-400 transition-colors resize-none" placeholder="Tell us what you need help with..." />
              </div>
              <button type="submit" className="w-full bg-red-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-red-500 transition-colors shadow-lg shadow-red-600/30">
                Get My Free Estimate
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
          A+ Quality. Family Values. Your Handyman.
        </h2>
        <p className="mt-4 text-gray-500 text-lg max-w-2xl mx-auto">
          Stop putting off those home repairs. Let Louisville&apos;s A+ BBB
          rated handyman take care of your to-do list.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <a
            href={PHONE_HREF}
            className="inline-flex items-center justify-center gap-2 bg-red-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-red-700 transition-colors shadow-lg shadow-red-600/25"
          >
            <Phone className="w-5 h-5" />
            {PHONE}
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center justify-center gap-2 border-2 border-slate-800 text-slate-800 px-8 py-4 rounded-full text-lg font-semibold hover:bg-slate-50 transition-colors"
          >
            <Mail className="w-5 h-5" />
            Email Us
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-slate-950 text-slate-400 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center">
              <Wrench className="w-4 h-4 text-red-400" />
            </div>
            <span className="font-bold text-slate-200">
              Scotts Handyman Service LLC
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            {['Services', 'About', 'Testimonials', 'FAQ', 'Contact'].map(
              (item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-red-400 transition-colors">{item}</a>
              )
            )}
          </div>
          <div className="text-sm">&copy; {year} Scotts Handyman Service LLC</div>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Testimonials />
      <CTA />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  )
}
