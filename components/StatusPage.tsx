/** Centered message page for pages without a CMS hero (thank you, not found, errors). */
export default function StatusPage({
  icon,
  title,
  children,
}: {
  icon?: React.ReactNode
  title: string
  children?: React.ReactNode
}) {
  return (
    <div className="container-page flex min-h-[70svh] items-center justify-center pt-32 pb-20">
      <div className="card w-full max-w-xl animate-fade-up p-8 text-center sm:p-12">
        {icon && (
          <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-gold-50 text-3xl text-gold-600 dark:bg-ink-800 dark:text-gold-300">
            {icon}
          </div>
        )}
        <h1 className="font-serif text-3xl font-bold text-ink-900 sm:text-4xl dark:text-white">{title}</h1>
        {children}
      </div>
    </div>
  )
}
