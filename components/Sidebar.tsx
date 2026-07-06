// @/components/Sidebar.tsx

"use client";

import React, { useState } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  MoreHorizontal,
  LogOut,
  UserCircle,
  PanelLeftClose,
  PanelRightClose,
} from "lucide-react";
import clsx from "clsx";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Interface definitions
interface User {
  id: number;
  name: string;
  email: string;
  roles: { id: number; name: string }[];
}

interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType;
  items?: NavItem[];
  auth?: string[];
  style?: string;
}

interface SidebarProps {
  onMenuSelect: (href: string) => void;
  user: User;
  onLogout: () => void;
  isOpen: boolean;
  onToggle: () => void;
  items: NavItem[];
}

const AppVersion: React.FC = () => {
  const appVersion = "1.0.0";
  return (
    <div>
      <Badge variant="outline">v{appVersion}</Badge>
    </div>
  );
};

const Sidebar: React.FC<SidebarProps> = ({
  user,
  onLogout,
  isOpen,
  onToggle,
  items,
}) => {
  const pathname = usePathname();
  const [openMenus, setOpenMenus] = useState<string[]>([]);

  const isLinkActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  const toggleMenu = (name: string) => {
    setOpenMenus((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name]
    );
  };

  const ItemIcon = ({
    icon: Icon,
    className,
  }: {
    icon: React.ElementType;
    className?: string;
  }) => <Icon className={className} />;

  return (
    <div
      className={clsx(
        "print:hidden bg-gray-50 border-r border-gray-200 h-screen p-4 flex flex-col relative transition-all duration-300",
        isOpen ? "w-72" : "w-20"
      )}
    >
      <Button
        variant="ghost"
        size="icon"
        onClick={onToggle}
        className="z-10 absolute -right-4 top-8 bg-white border rounded-full text-gray-600 hover:bg-gray-100"
      >
        {isOpen ? <PanelLeftClose size={20} /> : <PanelRightClose size={20} />}
      </Button>

      <div
        className={clsx(
          "mb-6 flex items-center gap-4 transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0"
        )}
      >
        <div className="w-10 h-10 rounded-lg flex items-center justify-center">
          <img
            alt="Global Inti Sekawan Logo"
            className="rounded-lg"
            src="/logo.png"
          />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-800">GIS</h2>
          <p className="text-sm text-gray-500">Global Inti Sekawan</p>
        </div>
        <AppVersion />
      </div>

      <nav className="flex-grow overflow-y-auto pr-2">
        {items.map((item) =>
          item.items ? (
            // Menu dengan Sub-item (Collapsible)
            <Collapsible
              key={item.name}
              open={openMenus.includes(item.name)}
              onOpenChange={() => toggleMenu(item.name)}
              className="mb-1"
            >
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <CollapsibleTrigger className="w-full">
                      <div
                        className={clsx(
                          "flex items-center w-full py-2 px-3 rounded-md hover:bg-gray-100",
                          !isOpen && "justify-center"
                        )}
                      >
                        <ItemIcon
                          icon={item.icon}
                          className={clsx(
                            "h-5 w-5 text-gray-600",
                            isOpen ? "mr-3" : "mr-0"
                          )}
                        />
                        {isOpen && (
                          <span className="text-sm font-semibold">
                            {item.name}
                          </span>
                        )}
                      </div>
                    </CollapsibleTrigger>
                  </TooltipTrigger>
                  {!isOpen && (
                    <TooltipContent side="right">{item.name}</TooltipContent>
                  )}
                </Tooltip>
              </TooltipProvider>

              <CollapsibleContent
                className={clsx("mt-1", isOpen ? "pl-8" : "pl-0")}
              >
                {item.items.map((subItem) => (
                  <TooltipProvider key={subItem.href}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Link href={subItem.href}>
                          <div
                            className={clsx(
                              "flex items-center w-full my-1 text-sm h-9 px-3 py-2 rounded-md transition-colors hover:bg-gray-100",
                              isLinkActive(subItem.href)
                                ? "bg-blue-100 text-blue-700 font-semibold"
                                : "text-gray-600",
                              !isOpen && "justify-center"
                            )}
                          >
                            {subItem.icon && (
                              <ItemIcon
                                icon={subItem.icon}
                                className={clsx(
                                  "h-4 w-4",
                                  isOpen ? "mr-2" : "mr-0"
                                )}
                              />
                            )}
                            {isOpen && subItem.name}
                          </div>
                        </Link>
                      </TooltipTrigger>
                      {!isOpen && (
                        <TooltipContent side="right">
                          {subItem.name}
                        </TooltipContent>
                      )}
                    </Tooltip>
                  </TooltipProvider>
                ))}
              </CollapsibleContent>
            </Collapsible>
          ) : (
            // Menu Tanpa Sub-item (Link Langsung)
            <TooltipProvider key={item.href}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link href={item.href}>
                    <div
                      className={clsx(
                        "flex items-center w-full my-1 text-sm h-9 px-3 py-2 rounded-md transition-colors hover:bg-gray-100",
                        isLinkActive(item.href)
                          ? "bg-blue-100 text-blue-700 font-semibold"
                          : "text-gray-600",
                        !isOpen && "justify-center"
                      )}
                    >
                      <ItemIcon
                        icon={item.icon}
                        className={clsx(
                          "h-5 w-5 text-gray-600",
                          isOpen ? "mr-3" : "mr-0",
                          item.style || ""
                        )}
                      />
                      {isOpen && (
                        <span
                          className={clsx(
                            "font-semibold text-gray-700",
                            item.style || ""
                          )}
                        >
                          {item.name}
                        </span>
                      )}
                    </div>
                  </Link>
                </TooltipTrigger>
                {!isOpen && (
                  <TooltipContent side="right">{item.name}</TooltipContent>
                )}
              </Tooltip>
            </TooltipProvider>
          )
        )}
      </nav>

      {/* Footer Sidebar (User Info & Logout) */}
      <div className="mt-auto">
        {isOpen && (
          <Button onClick={onLogout} variant="outline" className="w-full mt-2">
            <LogOut className="mr-2 h-4 w-4" />
            <span>Keluar</span>
          </Button>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
