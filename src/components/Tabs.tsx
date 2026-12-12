import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

export interface Tab {
  id: string
  label: ReactNode
  panel: ReactNode
}

export interface TabsProps {
  tabs: Tab[]
  defaultTab?: string
  value?: string
  onChange?: (id: string) => void
  ariaLabel?: string
}

export function Tabs({ tabs, defaultTab, value, onChange, ariaLabel = 'Tabs' }: TabsProps) {
  const baseId = useId()
  const [internalTab, setInternalTab] = useState(defaultTab ?? tabs[0]?.id ?? '')
  const active = value ?? internalTab
  const refs = useRef<Array<HTMLButtonElement | null>>([])

  const select = (id: string) => {
    if (!value) setInternalTab(id)
    onChange?.(id)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = tabs.findIndex((tab) => tab.id === active)
    if (index === -1) return

    let next = index
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length
    else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = tabs.length - 1
    else return

    event.preventDefault()
    refs.current[next]?.focus()
    select(tabs[next].id)
  }

  return (
    <div className="ottimo">
      <div className="tabs" role="tablist" aria-label={ariaLabel} onKeyDown={onKeyDown}>
        {tabs.map((tab, index) => {
          const selected = tab.id === active
          return (
            <button
              key={tab.id}
              ref={(node) => { refs.current[index] = node }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${index}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${index}`}
              tabIndex={selected ? 0 : -1}
              className="tab"
              onClick={() => select(tab.id)}
            >
              {tab.label}
            </button>
          )
        })}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${baseId}-panel-${index}`}
          aria-labelledby={`${baseId}-tab-${index}`}
          tabIndex={0}
          hidden={tab.id !== active}
          className="tab-panel"
        >
          {tab.panel}
        </div>
      ))}
    </div>
  )
}