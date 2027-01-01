import type { ReactNode } from 'react'

// One step card: a header row (Step N + title) and labelled rows under it,
// as in the design: Step / Goal or Instruction / Action / Result / Quick check.
export function StepCard({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <div className="step-card">
      <div className="step-card__row">
        <div className="step-card__label step-card__label--step">{label}</div>
        <div className="step-card__cell step-card__title">{title}</div>
      </div>
      {children}
    </div>
  )
}

export function StepRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="step-card__row step-card__row--ruled">
      <div className="step-card__label">{label}</div>
      <div className="step-card__cell">{children}</div>
    </div>
  )
}
