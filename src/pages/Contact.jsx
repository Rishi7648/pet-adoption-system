import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send, MessageSquare, Loader2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

const contactInfo = [
  {
    icon: Mail,
    title: 'Email Us',
    detail: 'hello@petpal.com',
    sub: 'We reply within 24 hours',
    gradient: 'from-orange-400 to-amber-500',
  },
  {
    icon: Phone,
    title: 'Call Us',
    detail: '+1 (555) 123-4567',
    sub: 'Mon-Fri 9am-6pm EST',
    gradient: 'from-teal-400 to-emerald-500',
  },
];

const faqs = [
  {
    q: 'How does the adoption process work?',
    a: 'Browse pets, submit an adoption request, meet the pet, and welcome them home! Our team reviews each application carefully.',
  },
  {
    q: 'Is there an adoption fee?',
    a: "Yes, adoption fees vary by pet and cover vaccinations, spay/neuter, and initial vet checkups. Fees are listed on each pet's profile.",
  },
  {
    q: 'Can I return a pet after adoption?',
    a: 'We have a 30-day return policy. Our priority is ensuring every pet finds the right forever home.',
  },
  {
    q: 'How do I list my pet for adoption?',
    a: `Sign up, go to "Give for Adoption," fill in your pet's details and photos, and submit. Our team will review and publish your listing.`,
  },
];

export default function Contact() {
  const { showToast } = useApp();

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      showToast('Please fill in all required fields.', 'warning');
      return;
    }

    setSubmitting(true);

    setTimeout(() => {
      showToast("Message sent! We'll get back to you soon.", 'success');

      setForm({
        name: '',
        email: '',
        subject: '',
        message: '',
      });

      setSubmitting(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pet-gradient-hero relative overflow-hidden py-16 md:py-24">
        <div className="absolute inset-0 paw-pattern opacity-40" />

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <MessageSquare className="mx-auto mb-6 h-12 w-12 text-orange-500" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-3 text-4xl font-extrabold md:text-5xl"
          >
            Get in{' '}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              Touch
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto max-w-xl text-lg text-muted-foreground"
          >
            Have questions about pet adoption? We're here to help you find the perfect companion.
          </motion.p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="px-6 py-12 md:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-6 sm:grid-cols-2">
            {contactInfo.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm hover:shadow-lg transition-all"
              >
                <div
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} mb-4`}
                >
                  <item.icon className="h-7 w-7 text-white" />
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  {item.title}
                </h3>

                <p className="text-sm font-medium text-gray-700">
                  {item.detail}
                </p>

                <p className="text-xs text-gray-400 mt-1">
                  {item.sub}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="px-6 py-12 md:py-16 bg-muted/30">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-gray-100 bg-white p-8 md:p-12 shadow-sm"
          >
            <h2 className="mb-2 text-2xl font-bold text-gray-900">
              Send Us a Message
            </h2>

            <p className="mb-8 text-muted-foreground">
              Fill out the form below and we'll get back to you as soon as possible.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Full Name *
                  </label>

                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                    placeholder="Your name"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:bg-white focus:ring-2 focus:ring-orange-100 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Email *
                  </label>

                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:bg-white focus:ring-2 focus:ring-orange-100 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Subject
                </label>

                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  placeholder="What's this about?"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:bg-white focus:ring-2 focus:ring-orange-100 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Message *
                </label>

                <textarea
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Tell us how we can help..."
                  rows={5}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:bg-white focus:ring-2 focus:ring-orange-100 transition resize-none"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-3 text-white font-semibold shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 transition-shadow disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-12 md:py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-3 text-center text-3xl font-bold">
            Frequently Asked Questions
          </h2>

          <p className="mb-10 text-center text-muted-foreground">
            Quick answers to common questions about pet adoption.
          </p>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-xl border border-gray-100 bg-white shadow-sm overflow-hidden"
              >
                <button
                  onClick={() =>
                    setOpenFaq(openFaq === i ? null : i)
                  }
                  className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900">
                    {faq.q}
                  </span>

                  <motion.span
                    animate={{ rotate: openFaq === i ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-gray-400 ml-4 flex-shrink-0"
                  >
                    ▾
                  </motion.span>
                </button>

                <motion.div
                  initial={false}
                  animate={{
                    height: openFaq === i ? 'auto' : 0,
                    opacity: openFaq === i ? 1 : 0,
                  }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-4 text-sm text-muted-foreground leading-relaxed">
                    {faq.a}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}