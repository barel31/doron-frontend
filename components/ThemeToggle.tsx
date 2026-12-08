'use client'

import {useTheme} from 'next-themes'
import {MoonIcon, SunIcon} from './icons'
import {cn} from '@/lib/utils'

export default function ThemeToggle({className}: {className?: string}) {
  const {resolvedTheme, setTheme} = useTheme()

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className={cn(
        'inline-flex size-10 cursor-pointer items-center justify-center rounded-full text-xl transition-colors hover:bg-current/10',
        className,
      )}
      aria-label="החלפת מצב תצוגה (בהיר / כהה)"
      title="מצב בהיר / כהה"
    >
      {/* Both icons render on the server; CSS picks one, so there is no hydration flash. */}
      <MoonIcon className="dark:hidden" />
      <SunIcon className="hidden dark:block" />
    </button>
  )
}
