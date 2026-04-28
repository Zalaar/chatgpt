export function ContactPage() {
  return (
    <section className="mx-auto max-w-xl cyber-card p-6">
      <h2 className="mb-4 text-xl font-semibold">Contact Us</h2>
      <form className="space-y-4">
        <div>
          <label className="mb-1 block text-sm">Name</label>
          <input className="cyber-input" type="text" />
        </div>
        <div>
          <label className="mb-1 block text-sm">Email</label>
          <input className="cyber-input" type="email" />
        </div>
        <div>
          <label className="mb-1 block text-sm">Message</label>
          <textarea className="cyber-input min-h-32" />
        </div>
        <button className="rounded-full border border-cyber-accent bg-cyber-accent/20 px-5 py-2 shadow-glow">Send</button>
      </form>
    </section>
  );
}
