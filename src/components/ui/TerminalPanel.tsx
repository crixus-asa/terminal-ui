import { ComponentProps, CSSProperties, ReactNode } from "react"

import { cn } from "../../utils"
import { TerminalCornerBrackets } from "./TerminalCornerBrackets"

type TerminalPanelProps = ComponentProps<"div"> & {
  eyebrow?: ReactNode
  title?: ReactNode
  titleAs?: "h1" | "h2" | "h3" | "h4"
  actions?: ReactNode
}

function TerminalPanel({
  eyebrow,
  title,
  titleAs = "h2",
  actions,
  className,
  style,
  children,
  ...props
}: TerminalPanelProps) {
  const Title = titleAs
  const panelStyle: CSSProperties = {
    ...({ "--terminal-corner-color": "var(--comp-panel-corner)" } as CSSProperties),
    border: "1px solid var(--comp-panel-border)",
    background: "var(--comp-panel-bg)",
    fontFamily: "var(--comp-panel-font)",
    ...style,
  }

  return (
    <div
      data-slot="terminal-panel"
      data-terminal-chamfer="xl"
      className={cn(
        "relative flex flex-col gap-[var(--terminal-section-gap)] p-[var(--terminal-panel-padding)]",
        className
      )}
      style={panelStyle}
      {...props}
    >
      <TerminalCornerBrackets />
      {(eyebrow || title || actions) && (
        <header className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-[var(--terminal-space-1)]">
            {eyebrow && (
              <span className="text-[length:var(--terminal-font-size-caption)] leading-[var(--terminal-line-height-tight)] uppercase tracking-[0.12em] text-[var(--comp-panel-label)]">
                {eyebrow}
              </span>
            )}
            {title && (
              <Title className="text-[length:var(--terminal-font-size-body)] leading-[var(--terminal-line-height-tight)] font-semibold text-foreground">
                {title}
              </Title>
            )}
          </div>
          {actions && (
            <div className="flex shrink-0 items-center gap-[var(--terminal-space-2)]">
              {actions}
            </div>
          )}
        </header>
      )}
      {children}
    </div>
  )
}

export { TerminalPanel }
