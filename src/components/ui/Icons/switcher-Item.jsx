import { cn } from "../../../lib/utils.jsx"
import { InitialAvatar } from "./Initial-Avtar"
import { ChevronRight, Check, ExternalLink } from "lucide-react"
import { useState } from "react"

export function SwitcherItem({
    name,
    domain,
    isSelected = false,
    isActive = false,
    subMenuItems = [],
    onClick,           // parent click = switch domain
    onSubItemClick,    // child click
}) {
    const [isExpanded, setIsExpanded] = useState(false)
    const hasSubMenu = subMenuItems.length > 0

    return (
        <div className="relative">
            {/* MAIN BUTTON */}
            <button
                onClick={() => {
                    if (isSelected) return
                    onClick?.()
                }}
                className={cn(
                    "w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200",
                    "hover:bg-accent/80 hover:shadow-sm group relative overflow-hidden",
                    isActive && "bg-primary shadow-md hover:bg-primary hover:shadow-lg",
                    isSelected && !isActive && "bg-accent ring-1 ring-primary/20"
                )}
            >
                {/* HOVER GLOW */}
                <div
                    className={cn(
                        "absolute inset-0 opacity-0 transition-opacity duration-300",
                        "bg-gradient-to-r from-primary/5 via-primary/10 to-transparent",
                        "group-hover:opacity-100",
                        isActive && "from-white/5 via-white/10"
                    )}
                />

                <InitialAvatar
                    name={name}
                    variant={isActive ? "primary" : "default"}
                    className={cn(
                        "transition-transform duration-200 group-hover:scale-105",
                        isActive && "ring-2 ring-white/30 bg-white/20 text-primary-foreground"
                    )}
                />

                {/* NAME + DOMAIN */}
                <div className="flex-1 text-left min-w-0 relative z-10">
                    <p
                        className={cn(
                            "font-medium truncate transition-colors duration-200",
                            isActive
                                ? "text-primary-foreground"
                                : "text-foreground group-hover:text-foreground"
                        )}
                    >
                        {name}
                    </p>

                    <p
                        className={cn(
                            "text-xs truncate transition-colors duration-200",
                            isActive
                                ? "text-primary-foreground/70"
                                : "text-muted-foreground"
                        )}
                    >
                        {domain}
                    </p>
                </div>

                {/* RIGHT SIDE ICONS */}
                <div className="flex items-center gap-2 relative z-10">
                    {isSelected && !isActive && (
                        <Check className="w-4 h-4 text-primary" />
                    )}

                    {hasSubMenu && (
                        <ChevronRight
                            onClick={(e) => {
                                e.stopPropagation() // ⭐ prevent triggering parent click
                                setIsExpanded((x) => !x)
                            }}
                            className={cn(
                                "w-4 h-4 transition-all duration-200 cursor-pointer",
                                isActive
                                    ? "text-primary-foreground/70"
                                    : "text-muted-foreground",
                                isExpanded && "rotate-90"
                            )}
                        />
                    )}
                </div>
            </button>

            {/* SUBMENU */}
            {hasSubMenu && (
                <div
                    className={cn(
                        "overflow-hidden transition-all duration-300 ease-out",
                        isExpanded ? "max-h-[999px] opacity-100" : "max-h-0 opacity-0"
                    )}
                >
                    <div className="ml-6 mt-1 space-y-1 border-l-2 border-border pl-4 py-1">
                        {subMenuItems.map((item) => (

                            <button
                                key={item.id}
                                onClick={(e) => {
                                    e.stopPropagation()
                                    if (item?.isSelected) return;
                                    onSubItemClick?.(item)
                                }}
                                className={cn(
                                    "w-full flex items-start gap-2 px-3 py-2 rounded-lg text-sm transition-all duration-150",
                                    item.isSelected
                                        ? "bg-accent text-foreground cursor-default"
                                        : "text-muted-foreground hover:text-foreground hover:bg-accent/60",
                                    "group/sub"
                                )}
                            >
                                <div className="flex flex-col flex-1 items-start text-left">
                                    <span className="font-medium">{item.name || item.label}</span>

                                    <span className="text-xs text-muted-foreground">
                                        {Array.isArray(item.domain)
                                            ? item.domain.join(", ")
                                            : item.domain || "—"}
                                    </span>
                                </div>

                                {item.isSelected ? (
                                    <Check className="w-3 h-3 text-primary" />
                                ) : (
                                    <ExternalLink className="w-3 h-3 opacity-0 group-hover/sub:opacity-100 transition-opacity" />
                                )}

                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}




