import type { Meta, StoryObj } from "@storybook/react";
import { SidebarMenu, type MenuItem } from "./SidebarMenu";
import { useState } from "react";

const meta = {
  title: "Components/SidebarMenu",
  component: SidebarMenu,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof SidebarMenu>;

export default meta;

const sampleItems: MenuItem[] = [
  { id: "1", label: "Home", href: "/" },
  {
    id: "2",
    label: "Products",
    children: [
      { id: "2-1", label: "Electronics", href: "/elec" },
      {
        id: "2-2",
        label: "Clothing",
        children: [
          { id: "2-2-1", label: "Men", href: "/men" },
          { id: "2-2-2", label: "Women", href: "/women" },
        ],
      },
    ],
  },
  { id: "3", label: "About Us", href: "/about" },
  { id: "4", label: "Contact", href: "/contact" },
];

const SidebarDemo = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ padding: "20px", height: "100vh", background: "#f0f0f0" }}>
      <h1>My Awesome App</h1>
      <p>Click the button below to open the navigation.</p>

      <button
        onClick={() => setIsOpen(true)}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
          background: "#333",
          color: "white",
          border: "none",
          borderRadius: "4px",
        }}
      >
        ☰ Open Menu
      </button>

      <SidebarMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        items={sampleItems}
      />
    </div>
  );
};

export const Default: StoryObj<typeof SidebarMenu> = {
  render: () => <SidebarDemo />,
};

export const InitiallyOpen: StoryObj<typeof SidebarMenu> = {
  render: () => {
    const [isOpen, setIsOpen] = useState(true);
    return (
      <div style={{ height: "100vh" }}>
        <SidebarMenu
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          items={sampleItems}
        />
      </div>
    );
  },
};
