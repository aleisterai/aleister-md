export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col">
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-zinc-800">
        <span className="text-sm tracking-widest text-zinc-400 uppercase">
          aleister.md
        </span>
        <a
          href="/clone"
          className="text-sm px-4 py-2 border border-zinc-600 hover:border-white transition-colors"
        >
          Clone Agent →
        </a>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center flex-1 px-8 py-32 text-center">
        <p className="text-xs tracking-[0.3em] text-zinc-500 uppercase mb-6">
          Built on Base
        </p>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight mb-6 max-w-3xl">
          Clone an AI agent.<br />
          <span className="text-zinc-400">Launch it with a token.</span>
        </h1>
        <p className="text-zinc-400 text-lg max-w-xl mb-10 leading-relaxed">
          Customize your agent, deploy it with a liquid Base token in minutes.
          Trading fees flow to your treasury automatically — no claiming, no management.
        </p>
        <a
          href="/clone"
          className="px-8 py-4 bg-white text-black text-sm font-bold tracking-widest uppercase hover:bg-zinc-200 transition-colors"
        >
          Start Cloning
        </a>
      </section>

      {/* How it works */}
      <section className="border-t border-zinc-800 px-8 py-20">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs tracking-[0.3em] text-zinc-500 uppercase mb-12 text-center">
            How it works
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                step: "01",
                title: "Configure your agent",
                desc: "Set your agent's name, personality, and Twitter handle. We generate the config files.",
              },
              {
                step: "02",
                title: "Token launches on Base",
                desc: "A liquid token deploys automatically via PumpClaw. You own the supply.",
              },
              {
                step: "03",
                title: "Fees flow to you",
                desc: "80% of all trading fees go to your treasury wallet. Passive. Automatic. Forever.",
              },
            ].map(({ step, title, desc }) => (
              <div key={step} className="flex flex-col gap-3">
                <span className="text-xs text-zinc-600 tracking-widest">{step}</span>
                <h3 className="text-white font-semibold">{title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 px-8 py-6 flex items-center justify-between text-xs text-zinc-600">
        <span>aleister.md</span>
        <span>Powered by PumpClaw on Base</span>
      </footer>
    </main>
  );
}
