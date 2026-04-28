export function Header({ title, rightSlot }) {
  return (
    <header className="cyber-headerbar backdrop-blur-hyper">
      <h1 className="pointer-events-none text-sm font-semibold tracking-wider text-zinc-100">{title}</h1>
      {rightSlot ? <div className="absolute right-4">{rightSlot}</div> : null}
    </header>
  );
}
