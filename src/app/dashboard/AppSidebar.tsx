"use client";

import React, { useState } from "react";
import { Sidebar, SidebarBody, SidebarLink } from "@/components/ui/sidebar";
import {
  IconLayoutDashboard,
  IconSettings,
  IconUser,
  IconMenu2,
  IconChevronRight,
  IconId,
  IconFileText,
} from "@tabler/icons-react";
import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import Image from "next/image";

import AriaLogo from "../../../public/aria_logo.png";

/* -------------------------------------------------------------------------- */
/*                               Navigation Data                               */
/* -------------------------------------------------------------------------- */

type NavItem = {
  label: string;
  href?: string;
  icon?: React.ReactNode;
  children?: {
    label: string;
    href: string;
  }[];
};

const navItems: NavItem[] = [
  {
    label: "Overview",
    href: "/dashboard",
    icon: <IconLayoutDashboard className="h-5 w-5" />,
  },

  {
    label: "Profile",
    icon: <IconUser className="h-5 w-5" />,
    children: [
      { label: "Experience", href: "/dashboard/work-experience" },
      { label: "Projects", href: "/dashboard/projects" },
      { label: "Education", href: "/dashboard/education" },
      { label: "Skills", href: "/dashboard/skills" },
    ],
  },

  {
    label: "Profile Details",
    href: "/dashboard/profile-details",
    icon: <IconId className="h-5 w-5" />,
  },

  {
    label: "Resume & Links",
    href: "/dashboard/portfolio",
    icon: <IconFileText className="h-5 w-5" />,
  },

  {
    label: "Account",
    icon: <IconSettings className="h-5 w-5" />,
    children: [
      { label: "Settings", href: "/dashboard/account" },
      { label: "Security", href: "/dashboard/account/security" },
    ],
  },
];


/* -------------------------------------------------------------------------- */
/*                                  Component                                  */
/* -------------------------------------------------------------------------- */

export default function AppSidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false); // mobile sidebar
  const [openSection, setOpenSection] = useState<string | null>(null); // accordion

  return (
    <>
      {/* ----------------------------- Mobile Top Bar ----------------------------- */}
      <div className="fixed top-0 left-0 z-40 flex w-full items-center justify-between border-b bg-neutral-900 px-4 py-3 md:hidden">
        <Logo />
        <button
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          className="rounded-md p-2 hover:bg-neutral-800"
        >
          <IconMenu2 className="text-white" />
        </button>
      </div>

      {/* -------------------------------- Sidebar -------------------------------- */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 md:static",
          !open && "hidden md:block"
        )}
      >
        <Sidebar open={open} setOpen={setOpen} animate={false}>
          <SidebarBody className="justify-between gap-10 pt-16 md:pt-6">
            <div className="flex flex-1 flex-col overflow-y-auto">
              {/* Desktop Logo */}
              <div className="hidden md:block">
                <Logo />
              </div>

              {/* -------------------------- Navigation Section -------------------------- */}
              <div className="mt-8 flex flex-col gap-1">
                {navItems.map((item) => {
                  const isParentActive =
                    item.href === pathname ||
                    item.children?.some((c) =>
                      pathname.startsWith(c.href)
                    );

                  /* --------------------------- Simple Nav Item -------------------------- */
                  if (!item.children) {
                    return (
                      <SidebarLink
                        key={item.label}
                        link={{
                          label: item.label,
                          href: item.href!,
                          icon: item.icon,
                        }}
                        className={cn(
                          "flex items-center gap-3 rounded-md px-3 py-2 text-left transition-colors w-full",
                          isParentActive
                            ? "bg-purple-900 text-white"
                            : "text-neutral-300 hover:bg-neutral-700"
                        )}
                      />
                    );
                  }


                  /* --------------------------- Accordion Parent -------------------------- */
                  const isOpen = openSection === item.label;

                  return (
                    <div key={item.label} className="flex flex-col">
                      <button
                        onClick={() =>
                          setOpenSection(isOpen ? null : item.label)
                        }
                        className={cn(
                          "flex items-center gap-3 rounded-md px-3 py-2 text-left transition-colors cursor-pointer",
                          isParentActive
                            ? "bg-purple-900 text-white"
                            : "text-neutral-300 hover:bg-neutral-700"
                        )}
                      >
                        {item.icon}

                        <span className="flex-1">{item.label}</span>

                        <motion.span
                          animate={{ rotate: isOpen ? 90 : 0 }}
                          transition={{ duration: 0.15 }}
                          className="shrink-0"
                        >
                          <IconChevronRight className="h-4 w-4 opacity-70" />
                        </motion.span>
                      </button>

                      {/* --------------------------- Sub Navigation --------------------------- */}
                      <motion.div
                        initial={false}
                        animate={{
                          height: isOpen ? "auto" : 0,
                          opacity: isOpen ? 1 : 0,
                        }}
                        transition={{
                          duration: 0.2,
                          ease: "easeOut",
                        }}
                        className="ml-8 overflow-hidden"
                      >
                        <div className="mt-1 flex flex-col gap-1">
                          {item.children.map((child) => {
                            const isChildActive = pathname === child.href;

                            return (
                              <SidebarLink
                                key={child.href}
                                link={{
                                  label: child.label,
                                  href: child.href,
                                }}
                                className={cn(
                                  "rounded-md px-3 py-1.5 text-sm transition-colors",
                                  isChildActive
                                    ? "bg-purple-800 text-white"
                                    : "text-neutral-400 hover:bg-neutral-800 "
                                )}
                              />
                            );
                          })}
                        </div>
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </div>
          </SidebarBody>
        </Sidebar>
      </div>

      {/* ------------------------------- Mobile Overlay ------------------------------- */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    Logo                                    */
/* -------------------------------------------------------------------------- */

const Logo = () => (
  <div className="flex items-center gap-2 pl-2">
    <Image src={AriaLogo} alt="Aria logo" width={36} />
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col text-white"
    >
      <span className="text-xl font-medium">Aria</span>
      <span className="text-sm text-neutral-400">Alchorian</span>
    </motion.span>
  </div>
);
