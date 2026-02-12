import React from "react"
import { cn } from "../../../lib/utils.jsx"

const colorPalettes = {
  light: [
    "bg-amber-100",
    "bg-orange-100",
    "bg-yellow-100",
    "bg-rose-100",
    "bg-emerald-100",
    "bg-teal-100",
    "bg-cyan-100",
    "bg-violet-100",
  ],
  dark: [
    "dark:bg-blue-900/50",
    "dark:bg-indigo-900/50",
    "dark:bg-cyan-900/50",
    "dark:bg-teal-900/50",
    "dark:bg-sky-900/50",
    "dark:bg-violet-900/50",
    "dark:bg-purple-900/50",
    "dark:bg-slate-700/50",
  ],
}

function getColorByName(name) {
  const hash = name
    .split("")
    .reduce((acc, char) => acc + char.charCodeAt(0), 0)

  const lightIndex = hash % colorPalettes.light.length
  const darkIndex = hash % colorPalettes.dark.length

  // Only background colors — text will be controlled separately
  return `${colorPalettes.light[lightIndex]} ${colorPalettes.dark[darkIndex]}`
}

export function InitialAvatar({ name, size = "md", variant = "default", className = "" }) {
  const initial = name.charAt(0).toUpperCase()
  const colorClass = variant === "default" ? getColorByName(name) : ""

  const sizeClasses = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-12 h-12 text-base",
  }

  const variantClasses = {
    default: colorClass,
    primary: "bg-primary text-primary-foreground",
    muted: "bg-muted text-muted-foreground",
  }

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full font-semibold transition-all duration-200",
        "ring-2 ring-transparent hover:ring-primary/20",
        "text-black dark:text-white",
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
    >
      {initial}
    </div>
  )
}
