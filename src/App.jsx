import { useState } from 'react';
import { 
  ShieldCheck, 
  Search, 
  Zap, 
  CheckCircle, 
  Building2, 
  Scale, 
  FileText, 
  ArrowRight,
  Lock,
  Briefcase
} from 'lucide-react';

export default function App() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      
      {/* 1. NAVIGATION */}
      <nav className="fixed w-full bg-white/90 backdrop-blur-md z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-8 h-8 text-blue-700" />
            <span className="text-2xl font-extrabold tracking-tight text-slate-900">Satetel AI</span>
          </div>
          <a href="#access" className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-full font-medium transition-all shadow-md">
            Request Early Access
          </a>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="pt-40 pb-20 px-6 lg:pt-48 lg:pb-32 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-800 font-medium text-sm mb-8">
            <Zap className="w-4 h-4" /> The Future of Regulatory Change Management
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
            When the law changes, <br className="hidden md:block" />
            <span className="text-blue-700">your business adapts instantly.</span>
          </h1>
          <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-3xl mx-auto">
            Stop guessing how new laws affect your company. Satetel AI acts as your superhuman compliance officer—reading regulatory updates, finding exactly what policies need to change, and giving your team a simple checklist to fix it.
          </p>
          
          <div id="access" className="max-w-md mx-auto bg-white p-2 rounded-2xl shadow-xl border border-slate-100">
            {submitted ? (
              <div className="p-4 bg-green-50 text-green-800 rounded-xl flex items-center justify-center gap-2 font-medium">
                <CheckCircle className="w-5 h-5" />
                Our production team will be in touch soon.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
                <input 
                  type="email" 
                  placeholder="Enter your work email..." 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-500 outline-none w-full"
                />
                <button type="submit" className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-xl font-semibold transition-colors whitespace-nowrap flex items-center justify-center gap-2">
                  Request Access <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 3. THE PROBLEM SECTION */}
      <section className="py-24 px-6 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">The old way of handling compliance is dangerous.</h2>
              <p className="text-lg text-slate-300 mb-6 leading-relaxed">
                Right now, when a new privacy law or financial regulation drops, your team spends weeks reading dense legal documents, trying to figure out if your company is at risk. 
              </p>
              <p className="text-lg text-slate-300 leading-relaxed">
                It is slow, it is confusing, and one missed detail can cost your business millions in fines. Knowing a rule changed isn't enough; you need to know exactly what it means for your daily operations.
              </p>
            </div>
            <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 blur-3xl rounded-full"></div>
              <h3 className="text-xl font-bold mb-4 text-red-400">The Manual Nightmare:</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="mt-1 w-2 h-2 rounded-full bg-red-500 shrink-0"></div>
                  <span className="text-slate-300">Paying lawyers to explain basic updates.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 w-2 h-2 rounded-full bg-red-500 shrink-0"></div>
                  <span className="text-slate-300">Manually searching through hundreds of company policy documents.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 w-2 h-2 rounded-full bg-red-500 shrink-0"></div>
                  <span className="text-slate-300">Hoping the engineering team remembers to update data retention rules.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS SECTION */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-16 text-slate-900">How Satetel AI protects your business.</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-3xl relative">
              <div className="w-16 h-16 bg-blue-100 text-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">1. Instant Monitoring</h3>
              <p className="text-slate-600">Our system constantly watches global and local laws. When a rule changes, we catch it instantly and translate the legal jargon into plain English.</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-3xl relative">
              <div className="w-16 h-16 bg-blue-100 text-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">2. Flawless Impact Analysis</h3>
              <p className="text-slate-600">The AI automatically scans your company's unique rulebook and highlights exactly which internal policies and departments are affected by the new law.</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-3xl relative">
              <div className="w-16 h-16 bg-blue-100 text-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">3. Automated Checklists</h3>
              <p className="text-slate-600">We do not just tell you there is a problem. Satetel AI creates a simple to-do list for your team to fix the issues, track progress, and stay perfectly compliant.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. OVER-EXAGGERATED FEATURES SECTION */}
      <section className="py-24 px-6 bg-blue-700 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">God-Mode for Risk Management.</h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">We have completely eliminated the human error from regulatory compliance. Your business is now bulletproof.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Superhuman Reading Speed", desc: "Our AI processes thousands of pages of legal text in seconds, summarizing exactly what you need to know." },
              { title: "Surgical Policy Mapping", desc: "Instantly links a new global law directly to the specific paragraph in your employee handbook." },
              { title: "Iron-Clad Audit Trails", desc: "Every action is recorded perfectly. When regulators knock on your door, hand them a flawless report instantly." },
              { title: "Department Automation", desc: "Automatically alerts the IT, Legal, and HR teams with their exact instructions so nobody drops the ball." }
            ].map((feature, idx) => (
              <div key={idx} className="bg-blue-800/50 border border-blue-600 p-6 rounded-2xl hover:bg-blue-800 transition-colors">
                <Zap className="w-6 h-6 text-blue-300 mb-4" />
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-blue-100 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TRUSTED INDUSTRIES SECTION */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-slate-900">Built for industries that cannot afford to fail.</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center gap-3">
              <Building2 className="w-10 h-10 text-blue-700" />
              <span className="font-semibold text-slate-800">Fintech</span>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center gap-3">
              <FileText className="w-10 h-10 text-blue-700" />
              <span className="font-semibold text-slate-800">Healthcare</span>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center gap-3">
              <Scale className="w-10 h-10 text-blue-700" />
              <span className="font-semibold text-slate-800">Government</span>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center gap-3">
              <Briefcase className="w-10 h-10 text-blue-700" />
              <span className="font-semibold text-slate-800">Insurance</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. THE COST OF DOING NOTHING (IMPACT) */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <Lock className="w-16 h-16 text-slate-900 mx-auto mb-6" />
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900">Peace of mind is finally possible.</h2>
          <p className="text-lg text-slate-600 mb-10 leading-relaxed">
            Imagine walking into a board meeting knowing with 100% certainty that your company is fully compliant with every new law passed this morning. No last-minute panic. No expensive emergency lawyer fees. Just smooth, uninterrupted business growth.
          </p>
        </div>
      </section>

      {/* 8. FOOTER & FINAL CTA */}
      <footer className="bg-slate-950 pt-20 pb-10 px-6 text-center text-white">
        <div className="max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-6">Secure your spot in our private rollout.</h2>
          <p className="text-slate-400 mb-8">Join the top compliance officers and legal operations directors who are automating their regulatory risk.</p>
          
          <div className="max-w-md mx-auto bg-slate-900 p-2 rounded-2xl border border-slate-800">
            {submitted ? (
              <div className="p-4 bg-green-900/30 text-green-400 rounded-xl flex items-center justify-center gap-2 font-medium">
                <CheckCircle className="w-5 h-5" />
                Our production team will be in touch soon.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
                <input 
                  type="email" 
                  placeholder="Enter your work email..." 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-xl bg-slate-800 text-white border-none focus:ring-2 focus:ring-blue-500 outline-none w-full"
                />
                <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-semibold transition-colors whitespace-nowrap">
                  Request Access
                </button>
              </form>
            )}
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto text-slate-500 text-sm">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <ShieldCheck className="w-5 h-5" />
            <span className="font-bold text-slate-300">Satetel AI</span>
          </div>
          <p>&copy; {new Date().getFullYear()} Satetel AI. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
}