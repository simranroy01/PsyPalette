"use client"

import { createContext, useCallback, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { usePathname } from "next/navigation"
import { Button } from "./button"
import styles from "./confirmation-dialog.module.css"

type ConfirmationOptions = {
  title: string
  description: string
  confirmLabel: string
  cancelLabel?: string
  destructive?: boolean
}

type ConfirmationContextValue = {
  confirm: (options: ConfirmationOptions) => Promise<boolean>
  registerLeaveGuard: (options: ConfirmationOptions) => () => void
  confirmLeave: (options?: Partial<ConfirmationOptions>) => Promise<boolean>
  allowDocumentExit: () => void
}

const ConfirmationContext = createContext<ConfirmationContextValue | null>(null)

export function useConfirmation() {
  const context = useContext(ConfirmationContext)
  if (!context) throw new Error("ConfirmationProvider is required.")
  return context
}

// Native page-close and reload warnings are controlled by the browser itself.
function warnBeforeUnload(event: BeforeUnloadEvent) {
  event.preventDefault()
  event.returnValue = ""
}

export function ConfirmationProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const [request, setRequest] = useState<ConfirmationOptions | null>(null)
  const response = useRef<((accepted: boolean) => void) | null>(null)
  const leaveGuard = useRef<ConfirmationOptions | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const cancelButton = useRef<HTMLButtonElement>(null)
  const titleId = useId()
  const descriptionId = useId()

  const settle = useCallback((accepted: boolean) => {
    const resolve = response.current
    response.current = null
    if (dialog.current?.open) dialog.current.close()
    if (!resolve) return
    setRequest(null)
    resolve(accepted)
  }, [])

  const confirm = useCallback((options: ConfirmationOptions) => {
    if (response.current) return Promise.resolve(false)
    return new Promise<boolean>((resolve) => {
      response.current = resolve
      setRequest(options)
    })
  }, [])

  const registerLeaveGuard = useCallback((options: ConfirmationOptions) => {
    leaveGuard.current = options
    window.addEventListener("beforeunload", warnBeforeUnload)
    return () => {
      if (leaveGuard.current !== options) return
      leaveGuard.current = null
      window.removeEventListener("beforeunload", warnBeforeUnload)
    }
  }, [])

  const confirmLeave = useCallback((options?: Partial<ConfirmationOptions>) => {
    return leaveGuard.current ? confirm({ ...leaveGuard.current, ...options }) : Promise.resolve(true)
  }, [confirm])

  const allowDocumentExit = useCallback(() => {
    leaveGuard.current = null
    window.removeEventListener("beforeunload", warnBeforeUnload)
  }, [])

  useLayoutEffect(() => {
    if (!request || !dialog.current) return
    if (!dialog.current.open) dialog.current.showModal()
    cancelButton.current?.focus()
  }, [request])

  useEffect(() => () => settle(false), [pathname, settle])
  useEffect(() => {
    const onPageHide = () => settle(false)
    window.addEventListener("pagehide", onPageHide)
    return () => {
      window.removeEventListener("pagehide", onPageHide)
      allowDocumentExit()
    }
  }, [allowDocumentExit, settle])

  const context = useMemo(() => ({ confirm, registerLeaveGuard, confirmLeave, allowDocumentExit }), [confirm, registerLeaveGuard, confirmLeave, allowDocumentExit])

  return <ConfirmationContext.Provider value={context}>
    {children}
    <dialog ref={dialog} className={styles.dialog} role="alertdialog" aria-modal="true" aria-labelledby={titleId} aria-describedby={descriptionId}
      onCancel={(event) => { event.preventDefault(); settle(false) }} onClose={() => { if (!dialog.current?.open) settle(false) }}>
      {request && <div className={styles.content}>
        <h2 id={titleId}>{request.title}</h2>
        <p id={descriptionId}>{request.description}</p>
        <div className={styles.actions}>
          <Button ref={cancelButton} type="button" variant="outline" onClick={() => settle(false)}>{request.cancelLabel ?? "Cancel"}</Button>
          <Button type="button" variant={request.destructive ? "destructive" : "default"} className={request.destructive ? styles.destructive : undefined} onClick={() => settle(true)}>{request.confirmLabel}</Button>
        </div>
      </div>}
    </dialog>
  </ConfirmationContext.Provider>
}
