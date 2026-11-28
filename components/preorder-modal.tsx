"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"

interface PreorderModalProps {
  isOpen: boolean
  onClose: () => void
}

const FINISH_OPTIONS = [
  { id: "raw-titanium", label: "Raw Titanium", swatch: "#8a8d91" },
  { id: "obsidian-black", label: "Obsidian Black", swatch: "#1a1a1a" },
] as const

export default function PreorderModal({ isOpen, onClose }: PreorderModalProps) {
  const [selectedFinish, setSelectedFinish] = useState<string>(FINISH_OPTIONS[0].id)
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return
    setIsSubmitted(false)
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email.trim()) return
    setIsSubmitted(true)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preorder-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-white/15 bg-[#0a0a0a] p-6 text-white shadow-2xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">
              First Edition Allocation
            </p>
            <h2 id="preorder-modal-title" className="mt-1 text-2xl font-semibold tracking-tight text-white">
              Reserve Momo X
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close reservation dialog"
            className="cursor-pointer rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/70 transition-colors hover:border-white/30 hover:text-white"
          >
            Close
          </button>
        </div>

        {isSubmitted ? (
          <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-6" role="status" aria-live="polite">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-emerald-400">
              Showcase Priority Reserved
            </p>
            <h3 className="mt-2 text-lg font-semibold text-white">You&apos;re on the Spring 2026 dispatch list.</h3>
            <p className="mt-2 text-xs leading-relaxed text-white/60">
              Configuration:{" "}
              <span className="font-medium text-white">
                {FINISH_OPTIONS.find((f) => f.id === selectedFinish)?.label}
              </span>{" "}
              ($549 USD). Confirmation logged for <span className="font-medium text-white">{email.trim()}</span>.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full cursor-pointer rounded-full bg-white py-3 text-xs font-semibold text-black transition-opacity hover:opacity-90"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <span className="block text-xs font-medium text-white/70">Select Anodized Finish</span>
              <div className="mt-2.5 grid grid-cols-2 gap-3" role="radiogroup" aria-label="Select Anodized Finish">
                {FINISH_OPTIONS.map((option) => {
                  const active = selectedFinish === option.id
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setSelectedFinish(option.id)}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-3 text-left text-xs font-medium transition-all ${
                        active
                          ? "border-white bg-white/10 text-white"
                          : "border-white/10 bg-white/[0.02] text-white/60 hover:border-white/25 hover:text-white"
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/30"
                        style={{ backgroundColor: option.swatch }}
                        aria-hidden="true"
                      />
                      <span>{option.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <label htmlFor="preorder-email" className="block text-xs font-medium text-white/70">
                Email Address for Allocation Notice
              </label>
              <input
                id="preorder-email"
                type="email"
                required
                maxLength={254}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-white focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-white/60">
              <span>Estimated Dispatch: Spring 2026</span>
              <span className="text-sm font-semibold text-white">$549 USD</span>
            </div>

            <button
              type="submit"
              className="w-full cursor-pointer rounded-full bg-white py-3.5 text-xs font-semibold tracking-wide text-black transition-opacity hover:opacity-90"
            >
              Confirm Priority Reservation — $549
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
