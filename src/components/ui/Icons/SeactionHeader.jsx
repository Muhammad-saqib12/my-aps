import React from "react";

export default function SectionHeader({
  icon: Icon,
  title,
  className = "",
  iconClassName = "w-4 h-4 text-muted-foreground",
}) {
  return (
    <div className={`flex items-center space-x-2 py-2 ${className}`}>
      {Icon && <Icon className={iconClassName} />}
      <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
        {title}
      </h3>
      <div className="flex-grow border-t border-border ml-2" />
    </div>
  );
}
