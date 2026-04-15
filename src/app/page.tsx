import { siteContent } from "@/data/content";
import { Code2, Cpu, Globe, Mail, MessageSquare, Rocket, Send, Terminal } from "lucide-react";

export default function Home() {
  const { navigation, hero, skills, contact, footer } = siteContent;

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-blue-100 antialiased">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-zinc-100 bg-white/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <Terminal className="w-6 h-6 text-blue-600" />
            <span>Dev<span className="text-blue-600">Freelance</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600">
            {navigation.links.map((link) => (
              <a key={link.label} href={link.href} className="hover:text-blue-600 transition-colors">
                {link.label}
              </a>
            ))}
          </div>
          <button className="bg-blue-600 text-white text-sm font-semibold px-6 py-2 rounded-full hover:bg-blue-700 transition-all active:scale-95 shadow-sm shadow-blue-200">
            {navigation.cta}
          </button>
        </div>
      </nav>

      <main className="pt-16">
        {/* Hero Section */}
        <section id="hero" className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-b from-blue-50/50 to-white">
          <div className="container mx-auto px-4 text-center">
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-100 rounded-full">
              {hero.badge}
            </span>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 text-zinc-900">
              {hero.title} <br />
              <span className="text-blue-600">
                {hero.subtitle}
              </span>
            </h1>
            <p className="max-w-2xl mx-auto text-zinc-500 text-lg md:text-xl mb-10 leading-relaxed font-medium">
              {hero.description}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto bg-blue-600 text-white font-bold px-10 py-4 rounded-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center justify-center gap-2 group">
                {hero.primaryCta}
                <Rocket className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full sm:w-auto bg-white border-2 border-zinc-100 text-zinc-900 font-bold px-10 py-4 rounded-xl hover:bg-zinc-50 transition-all">
                {hero.secondaryCta}
              </button>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 bg-zinc-50/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black mb-4 text-zinc-900">{skills.title}</h2>
              <p className="text-zinc-500 max-w-xl mx-auto font-medium">
                {skills.description}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {skills.categories.map((cat, idx) => (
                <div key={idx} className="p-8 rounded-3xl bg-white border border-zinc-100 shadow-sm hover:shadow-xl hover:shadow-zinc-200/50 transition-all duration-300">
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mb-6">
                    {cat.icon === "Globe" && <Globe className="w-7 h-7 text-blue-600" />}
                    {cat.icon === "Cpu" && <Cpu className="w-7 h-7 text-blue-600" />}
                    {cat.icon === "Code2" && <Code2 className="w-7 h-7 text-blue-600" />}
                  </div>
                  <h3 className="text-xl font-bold mb-1 text-zinc-900">{cat.title}</h3>
                  <p className="text-zinc-400 text-sm mb-6 font-medium">{cat.subtitle}</p>
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((item) => (
                      <span key={item} className="px-3 py-1 bg-zinc-50 text-zinc-600 text-xs font-bold rounded-lg border border-zinc-100">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <div className="space-y-8">
                <div>
                  <h2 className="text-4xl md:text-5xl font-black mb-6 text-zinc-900 leading-tight">
                    {contact.title}
                  </h2>
                  <p className="text-zinc-500 text-xl font-medium leading-relaxed">
                    {contact.description}
                  </p>
                </div>
                <div className="space-y-4">
                  <a href={`mailto:${contact.email}`} className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-100 hover:border-blue-200 transition-all group">
                    <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm">
                      <Mail className="w-5 h-5 text-blue-600" />
                    </div>
                    <span className="font-bold text-zinc-700 group-hover:text-blue-600 transition-colors">{contact.email}</span>
                  </a>
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-100 group">
                    <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm">
                      <MessageSquare className="w-5 h-5 text-blue-600" />
                    </div>
                    <span className="font-bold text-zinc-700">{contact.line}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-zinc-100 shadow-2xl shadow-zinc-100">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-zinc-700 ml-1">{contact.form.nameLabel}</label>
                      <input type="text" placeholder="John Doe" className="w-full px-5 py-3.5 rounded-xl bg-zinc-50 border-2 border-transparent focus:border-blue-600 focus:bg-white outline-none transition-all font-medium text-zinc-900" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-zinc-700 ml-1">{contact.form.emailLabel}</label>
                      <input type="email" placeholder="john@example.com" className="w-full px-5 py-3.5 rounded-xl bg-zinc-50 border-2 border-transparent focus:border-blue-600 focus:bg-white outline-none transition-all font-medium text-zinc-900" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-700 ml-1">{contact.form.subjectLabel}</label>
                    <input type="text" placeholder="I want to hire you" className="w-full px-5 py-3.5 rounded-xl bg-zinc-50 border-2 border-transparent focus:border-blue-600 focus:bg-white outline-none transition-all font-medium text-zinc-900" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-700 ml-1">{contact.form.messageLabel}</label>
                    <textarea placeholder="Tell me about your project..." className="w-full px-5 py-3.5 rounded-xl bg-zinc-50 border-2 border-transparent focus:border-blue-600 focus:bg-white outline-none transition-all font-medium text-zinc-900 min-h-[160px] resize-none" />
                  </div>
                  <button className="w-full bg-zinc-900 text-white font-bold py-4 rounded-xl hover:bg-blue-600 transition-all flex items-center justify-center gap-2 group">
                    {contact.form.buttonText}
                    <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-100 py-12 bg-zinc-50/30">
        <div className="container mx-auto px-4 text-center">
          <p className="text-zinc-400 text-sm font-bold">
            © {new Date().getFullYear()} {footer.text}
          </p>
        </div>
      </footer>
    </div>
  );
}
