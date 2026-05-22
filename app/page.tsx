export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium tracking-wide uppercase">
          For SaaS Founders &amp; Growth Teams
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Turn Churn Into Revenue With{" "}
          <span className="text-[#58a6ff]">AI-Powered Win-Back Emails</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Upload your churn data, let AI detect cancellation patterns, and get personalized email sequences deployed to Mailchimp or ConvertKit — automatically.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Recovering Churned Users — $15/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required for trial. Cancel anytime.</p>

        {/* Feature pills */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {["CSV Upload or API", "AI Pattern Analysis", "Segmented Sequences", "Mailchimp & ConvertKit", "Cancellation Reason Tagging"].map((f) => (
            <span key={f} className="px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-sm text-[#c9d1d9]">{f}</span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center">
          <p className="text-sm text-[#58a6ff] font-medium uppercase tracking-wide mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$15</p>
          <p className="text-[#6e7681] text-sm mb-6">/month · cancel anytime</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited churn data uploads",
              "AI-generated email sequences",
              "Cancellation reason segmentation",
              "Mailchimp & ConvertKit sync",
              "Win-back analytics dashboard",
              "Priority email support",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors text-sm"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: "How does the AI analyze my churn data?",
              a: "You upload a CSV export from your billing tool (Stripe, Chargebee, etc.) or connect via API. The AI clusters cancellation reasons, usage patterns, and tenure to identify distinct churn segments and crafts targeted email copy for each.",
            },
            {
              q: "Which email platforms are supported?",
              a: "ChurnBack integrates directly with Mailchimp and ConvertKit. Generated sequences are pushed as automations so you can review and activate them without leaving your email platform.",
            },
            {
              q: "What if I cancel my subscription?",
              a: "You can cancel anytime from your billing portal. Your data and generated sequences remain accessible for 30 days after cancellation so you can export everything.",
            },
          ].map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-sm text-[#8b949e] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} ChurnBack. All rights reserved.
      </footer>
    </main>
  );
}
