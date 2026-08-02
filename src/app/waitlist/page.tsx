import Image, { getImageProps } from "next/image"
import Link from "next/link"
import { Check } from "lucide-react"

import { WAITLIST } from "@/modules/waitlist/constants"
import { WaitlistForm } from "@/modules/waitlist/waitlist-form"
import waitlistBackground from "@/modules/waitlist/finalthumbnail.png"
import waitlistMobileBackground from "@/modules/waitlist/finalthumbnail-mobile.png"

export default function WaitlistPage() {
  const common = {
    alt: "A founder sitting with a vintage computer in a sunlit field",
    sizes: "100vw",
    quality: 100,
  } as const
  const {
    props: { srcSet: desktopBackground },
  } = getImageProps({ ...common, src: waitlistBackground, width: 1586, height: 992 })
  const {
    props: { srcSet: mobileBackground, ...backgroundProps },
  } = getImageProps({ ...common, src: waitlistMobileBackground, width: 1248, height: 2700 })

  return (
    <div className="waitlist-page relative isolate h-svh min-h-120 overflow-hidden bg-sky-200 text-foreground">
      <picture>
        <source media="(min-width: 640px)" srcSet={desktopBackground} />
        <source media="(max-width: 639px)" srcSet={mobileBackground} />
        <img {...backgroundProps} alt={common.alt} className="absolute inset-0 -z-20 size-full object-cover object-center" fetchPriority="high" />
      </picture>

      <header className="absolute inset-x-0 top-0 flex items-center px-5 pt-5 sm:px-10 sm:pt-8 lg:px-14 lg:pt-10">
        <Link className="flex items-center gap-3 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-white/70" href="/" aria-label="Noyara home">
          <Image className="size-10 rounded-md sm:size-11" src="/noyara-icon.png" alt="" width={44} height={44} priority />
          <span className="text-2xl font-semibold tracking-tight sm:text-3xl">Noyara</span>
        </Link>
      </header>

      <main className="absolute inset-x-0 top-[12svh] px-5 text-center sm:top-[15svh] sm:px-8">
        <div className="mx-auto flex max-w-4xl flex-col gap-4 sm:gap-10">
          <h1 className="mx-auto max-w-[820px] text-[clamp(1.625rem,7vw,1.8rem)] leading-[1.08] font-medium tracking-[-0.035em] text-balance sm:text-[clamp(2rem,4vw,2.95rem)]" aria-label={`${WAITLIST.headline[0]}—${WAITLIST.headline[1]}`}>
            {WAITLIST.headline[0]}
            <span className="hidden sm:inline" aria-hidden="true">-</span>
            <br className="hidden sm:block" />
            <span className="sm:hidden" aria-hidden="true">—</span>
            {WAITLIST.headline[1]}
          </h1>

          <WaitlistForm />

          <ul className="waitlist-benefits mx-auto flex max-w-3xl flex-wrap justify-center gap-x-6 gap-y-1.5 text-xs font-medium sm:gap-x-8 sm:gap-y-2 sm:text-sm">
            {WAITLIST.benefits.map((benefit) => (
              <li className="flex items-center gap-2" key={benefit}>
                <span className="flex size-5 items-center justify-center rounded-full bg-foreground text-primary">
                  <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                </span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </main>

      <footer className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-5 pb-5 text-xs text-white sm:px-10 sm:pb-8 sm:text-sm lg:px-14 lg:pb-9">
        <p>
          Created by{" "}
          <a className="font-medium underline decoration-white/60 underline-offset-4 hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white" href={WAITLIST.author.github} target="_blank" rel="noreferrer">
            {WAITLIST.author.name}
          </a>
        </p>
        <Link className="font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white" href="/privacy">
          Privacy Policy
        </Link>
      </footer>
    </div>
  )
}
