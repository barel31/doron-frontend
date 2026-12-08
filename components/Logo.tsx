import Image from 'next/image'
import {cn} from '@/lib/utils'

/** Gold emblem with the name set in the site's serif. Text takes the surrounding color. */
export default function Logo({className}: {className?: string}) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <Image src="/emblem.png" alt="" width={192} height={217} priority className="h-11 w-auto sm:h-12" />
      <span className="flex flex-col leading-none whitespace-nowrap">
        <span className="font-serif text-2xl font-bold">דורון חדד</span>
        <span className="mt-1 text-xs font-medium opacity-80">עורך דין וטוען רבני</span>
      </span>
    </span>
  )
}
