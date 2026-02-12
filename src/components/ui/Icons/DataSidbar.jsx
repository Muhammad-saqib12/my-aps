import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Plus, FileText, CheckCircle, Trash2 } from "lucide-react";
import Toast from "./Toast";

export default function DataSidebar({
  // Configuration props
  title = "Items",
  searchPlaceholder = "Search items",
  createButtonText = "Create Item",
  requestButtonText = null,
  docsButtonText = "Docs",
  showDocsButton = true,

  // Data props
  items = [],
  loading = false,
  error = "",
  searchQuery = "",
  onSearchChange = () => {},

  // Item configuration
  itemNameKey = "name",
  itemSubtitleKey = "subtitle",
  itemActiveKey = "active",
  itemIdKey = "id",

  // State props
  newlyCreatedItem = null,
  isCreating = false,
  activeItemId = null,
  toast = null,

  // Event handlers
  onCreateClick = () => {},
  onRequestClick = () => {},
  onItemClick = () => {},
  onToggleActive = () => {},
  onDeleteClick = () => {},
  onToastClose = () => {},

  // Custom render props
  renderItemActions = null,
  renderItemContent = null,
  renderItemLeading = null,
  renderEmptyState = null,

  // Styling
  className = "",
  itemClassName = "",
  activeItemClassName = "",
  newlyCreatedItemClassName = "",
}) {
  const navigate = useNavigate();
  const [optimisticToggles, setOptimisticToggles] = useState({});

  // Clear optimistic toggles when items update (after API call completes)
  useEffect(() => {
    setOptimisticToggles({});
  }, [items]);

  const filteredItems = items
    .map((item) => {
      const itemId = item[itemIdKey];
      // Apply optimistic update if exists
      if (optimisticToggles[itemId] !== undefined) {
        return {
          ...item,
          [itemActiveKey]: optimisticToggles[itemId],
        };
      }
      return item;
    })
    .filter((item) =>
      item[itemNameKey]?.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const renderDefaultItemActions = (item) => (
    <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
      {newlyCreatedItem?.id === item.id && (
        <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
      )}
      <button
        onClick={(e) => {
          e.stopPropagation();
          const newActiveState = !item[itemActiveKey];
          // Optimistically update UI immediately
          setOptimisticToggles((prev) => ({
            ...prev,
            [item[itemIdKey]]: newActiveState,
          }));
          // Call parent handler (async operation)
          onToggleActive(item[itemIdKey], item[itemActiveKey]);
        }}
        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-150 focus:outline-none cursor-pointer ${
          item[itemActiveKey] ? "bg-green-400" : "bg-gray-300 dark:bg-gray-600"
        }`}
        title={item[itemActiveKey] ? "Deactivate" : "Activate"}
      >
        <span
          className={`inline-block h-3.5 w-3.5 rounded-full bg-white transition-transform duration-150 ${
            item[itemActiveKey] ? "translate-x-4.5" : "translate-x-0.5"
          }`}
        />
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDeleteClick(item[itemIdKey]);
        }}
        className="p-1 rounded  transition-colors cursor-pointer"
        title="Delete item"
      >
        <Trash2 className="w-4 h-4 text-red-600 hover:text-red-400" />
      </button>
    </div>
  );

  const renderDefaultItemContent = (item, index) => {
    const isNewlyCreated = newlyCreatedItem?.id === item.id;
    const isActive = activeItemId === item.id;

    return (
      <div
        key={item[itemIdKey]}
        className={`group mb-1.5 p-3 rounded-lg cursor-pointer transition-all duration-200 ${
          isNewlyCreated
            ? "bg-green-50 border border-green-200 dark:bg-green-900/20 dark:border-green-800"
            : isActive
            ? "bg-accent text-accent-foreground"
            : "bg-background hover:bg-secondary border border-transparent"
        } ${itemClassName}`}
      >
        <div onClick={() => onItemClick(item)}>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              {renderItemLeading ? renderItemLeading(item) : null}
              <div className="flex-1 min-w-0">
                <div
                  className={`text-sm font-medium truncate ${
                    isActive ? "text-accent-foreground" : "text-foreground"
                  }`}
                >
                  {item[itemNameKey]}
                </div>
                {item[itemSubtitleKey] && (
                  <div
                    className={`text-xs mt-0.5 truncate ${
                      isActive
                        ? "text-accent-foreground/80"
                        : "text-muted-foreground"
                    }`}
                  >
                    {item[itemSubtitleKey]}
                  </div>
                )}
              </div>
            </div>
            {renderItemActions
              ? renderItemActions(item)
              : renderDefaultItemActions(item)}
          </div>
        </div>

        {isNewlyCreated && (
          <div className="flex items-center gap-1.5 mt-2 pt-2 border-t border-green-200 dark:border-green-800">
            <span className="text-xs text-green-600 dark:text-green-400">
              ✨ Newly created
            </span>
          </div>
        )}
      </div>
    );
  };

  const renderDefaultEmptyState = () => (
    <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
      <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-3">
        <Search className="w-5 h-5 text-muted-foreground" />
      </div>
      <p className="text-sm font-medium text-foreground mb-1">
        No {title.toLowerCase()} found
      </p>
      <p className="text-xs text-muted-foreground">
        {searchQuery
          ? "Try adjusting your search terms"
          : `Create a new ${title.toLowerCase().slice(0, -1)} to get started`}
      </p>
    </div>
  );

  return (
    <>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          duration={toast.duration}
          actions={toast.actions}
          onClose={onToastClose}
        />
      )}
      <div
        className={`w-80 bg-background border-r border-border h-screen overflow-hidden flex flex-col ${className}`}
      >
        {/* Header */}
        <div className="p-4 border-b border-border bg-background">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-foreground">{title}</h2>
            <div className="flex items-center gap-2">
              {requestButtonText && (
                <button
                  onClick={onRequestClick}
                  className="cursor-pointer flex items-center justify-center gap-1 px-1 py-1.5 text-xs  text-white bg-accent rounded-md hover:bg-accent/90 transition-all duration-200 shadow-md hover:shadow-lg transform   whitespace-nowrap"
                  type="button"
                >
                  <Plus className="w-2.5 h-2.5" />
                  {requestButtonText}
                </button>
              )}
            </div>
          </div>

          <button
            onClick={onCreateClick}
            disabled={isCreating}
            className={`w-full cursor-pointer flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-accent rounded-md hover:bg-accent/90 mb-3 transition-colors ${
              isCreating ? "opacity-50 cursor-not-allowed" : ""
            }`}
            type="button"
          >
            {isCreating ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Creating...
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                {createButtonText}
              </>
            )}
          </button>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-secondary/30 border border-border rounded-md text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
            />
          </div>
        </div>

        <div
          className={`p-2 flex-1 overflow-y-auto data-sidebar-scrollbar ${
            isCreating ? "opacity-50 pointer-events-none" : ""
          }`}
        >
          {loading && (
            <div className="flex flex-col items-center justify-center px-4 py-10">
              <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin mb-2"></div>
              <p className="text-sm text-muted-foreground">
                Loading {title.toLowerCase()}...
              </p>
            </div>
          )}
          {error && (
            <div className="px-4 py-6 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-md mx-2">
              <p className="text-sm text-red-600 dark:text-red-400 text-center">
                {error}
              </p>
            </div>
          )}
          {!loading &&
            !error &&
            filteredItems.length === 0 &&
            (renderItemContent
              ? renderItemContent(null)
              : renderDefaultEmptyState())}
          {!loading &&
            !error &&
            filteredItems.map((item, index) =>
              renderItemContent
                ? renderItemContent(item, index)
                : renderDefaultItemContent(item, index)
            )}
        </div>
      </div>
    </>
  );
}
