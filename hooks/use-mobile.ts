import * as React from "react"

// Modern responsive breakpoints
const BREAKPOINTS = {
  xs: 480,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const

type Breakpoint = keyof typeof BREAKPOINTS

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${BREAKPOINTS.md - 1}px)`)
    const onChange = () => {
      setIsMobile(window.innerWidth < BREAKPOINTS.md)
    }
    mql.addEventListener("change", onChange)
    setIsMobile(window.innerWidth < BREAKPOINTS.md)
    return () => mql.removeEventListener("change", onChange)
  }, [])

  return !!isMobile
}

// Enhanced responsive hook with multiple breakpoints
export function useResponsive() {
  const [breakpoint, setBreakpoint] = React.useState<Breakpoint>('md')
  const [isClient, setIsClient] = React.useState(false)

  React.useEffect(() => {
    setIsClient(true)
    
    const updateBreakpoint = () => {
      const width = window.innerWidth
      if (width < BREAKPOINTS.xs) setBreakpoint('xs')
      else if (width < BREAKPOINTS.sm) setBreakpoint('sm')
      else if (width < BREAKPOINTS.md) setBreakpoint('md')
      else if (width < BREAKPOINTS.lg) setBreakpoint('lg')
      else if (width < BREAKPOINTS.xl) setBreakpoint('xl')
      else setBreakpoint('2xl')
    }

    updateBreakpoint()
    window.addEventListener('resize', updateBreakpoint)
    return () => window.removeEventListener('resize', updateBreakpoint)
  }, [])

  return {
    breakpoint,
    isMobile: breakpoint === 'xs' || breakpoint === 'sm' || breakpoint === 'md',
    isTablet: breakpoint === 'md' || breakpoint === 'lg',
    isDesktop: breakpoint === 'xl' || breakpoint === '2xl',
    isClient,
    breakpoints: BREAKPOINTS,
  }
}

// Hook for responsive values
export function useResponsiveValue<T>(values: {
  xs?: T
  sm?: T
  md?: T
  lg?: T
  xl?: T
  '2xl'?: T
}): T | undefined {
  const { breakpoint } = useResponsive()
  
  // Return the most specific value for current breakpoint
  return values[breakpoint] ?? 
         values.xl ?? 
         values.lg ?? 
         values.md ?? 
         values.sm ?? 
         values.xs
}
