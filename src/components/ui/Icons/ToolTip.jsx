import React, { useState, useRef } from "react";
import { HelpCircle } from "lucide-react";

/**
 * Tooltip Component - Displays a tooltip with a message
 * @param {boolean} show - Whether to show the tooltip
 * @param {object} position - Position object with top and left properties
 * @param {string} message - The tooltip message to display
 * @param {string} className - Additional CSS classes
 */
export const Tooltip = ({ show, position, message, className = "" }) => {
  if (!show || !position || !message) return null;

  return (
    <div
      className={`fixed z-[99999] px-4 py-3 bg-zinc-800 dark:bg-zinc-900 text-white text-sm rounded-lg shadow-2xl max-w-xs pointer-events-none ${className}`}
      style={{
        top: `${position.top - 8}px`,
        left: `${position.left + 24}px`,
        transform: "translateY(-100%)",
      }}
    >
      <p className="leading-relaxed text-white">{message}</p>
      <div className="absolute bottom-0 left-6 translate-y-full w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-transparent border-t-zinc-800 dark:border-t-zinc-900"></div>
    </div>
  );
};

/**
 * InfoIconWithTooltip - A reusable component that shows an info icon with a tooltip on hover
 * @param {string} message - The tooltip message to display
 * @param {string} iconClassName - Additional CSS classes for the icon
 * @param {string} containerClassName - Additional CSS classes for the container
 */
export const InfoIconWithTooltip = ({
  message,
  iconClassName = "",
  containerClassName = "",
}) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const iconRef = useRef(null);

  const handleMouseEnter = () => {
    if (iconRef.current) {
      const rect = iconRef.current.getBoundingClientRect();
      setTooltipPosition({
        top: rect.top + window.scrollY,
        left: rect.left + window.scrollX,
      });
      setShowTooltip(true);
    }
  };

  const handleMouseLeave = () => {
    setShowTooltip(false);
  };

  return (
    <>
      <div
        ref={iconRef}
        className={`relative ${containerClassName}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <HelpCircle
          className={`w-4 h-4 text-muted-foreground hover:text-foreground cursor-help transition-colors ${iconClassName}`}
        />
      </div>
      <Tooltip
        show={showTooltip}
        position={tooltipPosition}
        message={message}
      />
    </>
  );
};

/**
 * useTooltip Hook - Custom hook for managing tooltip state
 * Useful when you need to manage multiple tooltips or have custom behavior
 */
export const useTooltip = () => {
  const [tooltips, setTooltips] = useState({});
  const [tooltipPositions, setTooltipPositions] = useState({});
  const tooltipRefs = {};

  const handleTooltipHover = (fieldName, show, ref) => {
    if (show && ref?.current) {
      const rect = ref.current.getBoundingClientRect();
      setTooltipPositions((prev) => ({
        ...prev,
        [fieldName]: {
          top: rect.top + window.scrollY,
          left: rect.left + window.scrollX,
        },
      }));
    }
    setTooltips((prev) => ({
      ...prev,
      [fieldName]: show,
    }));
  };

  const getTooltipRef = (fieldName) => {
    if (!tooltipRefs[fieldName]) {
      tooltipRefs[fieldName] = React.createRef();
    }
    return tooltipRefs[fieldName];
  };

  return {
    tooltips,
    tooltipPositions,
    handleTooltipHover,
    getTooltipRef,
  };
};

export default Tooltip;
