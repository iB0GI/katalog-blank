'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'

export function HeaderScrollWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    setIsScrolled(typeof window !== 'undefined' && window.scrollY > 10)
  }, [pathname])

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setIsScrolled(currentScrollY > 10)

      if (currentScrollY < 10) {
        setIsVisible(true)
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false)
      } else if (currentScrollY < lastScrollY) {
        setIsVisible(true)
      }

      setLastScrollY(currentScrollY)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  const isHomePage = pathname === '/'
  const isTransparent = isHomePage && !isScrolled

  return (
    <div
      className={`group sticky top-0 z-50 transition-transform duration-300 ease-in-out ${
        isVisible ? 'translate-y-0' : '-translate-y-full lg:translate-y-0'
      } ${isTransparent ? 'header-transparent' : ''}`}
      data-header-transparent={isTransparent ? 'true' : undefined}
    >
      {children}
    </div>
  )
}
