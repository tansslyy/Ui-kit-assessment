import { useState } from "react";
import "./SidebarMenu.css";

export interface MenuItem {
  id: string;
  label: string;
  href?: string;
  children?: MenuItem[];
}

export interface SidebarMenuProps {
  isOpen: boolean;
  onClose: () => void;
  items: MenuItem[];
}

export const SidebarMenu: React.FC<SidebarMenuProps> = ({
  isOpen,
  onClose,
  items,
}) => {
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  const toggleSubmenu = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const renderItems = (menuItems: MenuItem[], depth = 0) => {
    return (
      <ul className="menu-list" style={{ paddingLeft: depth === 0 ? 0 : 16 }}>
        {menuItems.map((item) => {
          const hasChildren = item.children && item.children.length > 0;
          const isExpanded = expandedIds.includes(item.id);
          return (
            <li key={item.id} className="menu-item-wrapper">
              {hasChildren ? (
                <div>
                  <button
                    className="menu-button submenu-toggle"
                    onClick={() => toggleSubmenu(item.id)}
                  >
                    <span>{item.label}</span>
                    <span className={`chevron ${isExpanded ? "rotated" : ""}`}>
                      ▼
                    </span>
                  </button>

                  <div
                    className={`submenu-container ${isExpanded ? "open" : ""}`}
                  >
                    {renderItems(item.children!!, depth + 1)}
                  </div>
                </div>
              ) : (
                <a href={item.href || "#"} className="menu-button menu-link">
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    );
  };
  return (
    <>
      <div
        className={`sidebar-overlay ${isOpen ? "visible" : ""}`}
        onClick={onClose}
      />

      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <h3>Menu</h3>
          <button
            className="close-btn"
            onClick={onClose}
            aria-label="Close menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <nav className="sidebar-content">{renderItems(items)}</nav>
      </div>
    </>
  );
};
