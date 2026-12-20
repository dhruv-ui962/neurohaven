// Re-mounts on every navigation, so each page glides in.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in mx-auto w-full max-w-5xl px-4 pb-10">{children}</div>;
}
