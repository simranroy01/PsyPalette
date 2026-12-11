"use client"

import { useEffect, useRef, useState } from "react"

export function useSessionView() {
  const sectionRef = useRef<HTMLElement>(null)
  const [sessionView, setSessionView] = useState(false)

  useEffect(() => {
    if (!sessionView) return
    const shell = sectionRef.current?.closest<HTMLElement>("[data-studio-shell]")
    if (!shell) return
    shell.dataset.sessionView = "true"
    return () => { delete shell.dataset.sessionView }
  }, [sessionView])

  return {
    sectionRef,
    sessionView,
    toggleSessionView: () => setSessionView((active) => !active),
  }
}
