import { BookIcon, BookOpenIcon, BriefcaseIcon, CircleCheckIcon, CircleHelpIcon, CircleIcon, SlackIcon } from "lucide-react"
import type { LucideIcon } from "lucide-react"

export type NavigationItem = {
  title: string
  href: string
  description?: string
  avatar?: {
    src?: string
    alt?: string
    fallback?: string
    icon?: LucideIcon
  }
  className?: string
}

export type NavigationLinkItem = {
  title: string
  href: string
  description?: string
  avatar?: {
    src?: string
    alt?: string
    fallback?: string
    icon?: LucideIcon
  }
  className?: string
}

export type NavigationMenuItemWithContent = 
  | {
      label: string
      featured?: {
        title?: string
        href?: string
        description?: string
      }
      items?: NavigationItem[]
      href?: never
      className?: string
    }
  | {
      label: string
      items?: (NavigationItem | NavigationLinkItem)[]
      href?: never
      featured?: never
      className?: string
    }
  | {
      label: string
      href: string
      items?: never
      featured?: never
      className?: string
    }

export type NavigationMenuConfig = {
  menus: NavigationMenuItemWithContent[]
}

export const navigationConfig: NavigationMenuConfig = {
  menus: [
    {
      label: "Developers",
      featured: {
        title: "Start an e-Tax with Speckit",
        href: "/",
        description: "A step-by-step guide to building an e-Tax with Speckit",
      },
      items: [
        {
          avatar: {
            icon: BookOpenIcon,
          },
          title: "Documentation",
          href: "/docs",
          description: "Start building",
        },
        {
          avatar: {
            icon: BookIcon,
          },
          title: "Blog",
          href: "/docs/installation",
          description: "Read about what we're up to",
        },
        {
          avatar: {
            icon: SlackIcon,
          },
          title: "Slack Community",
          href: "/docs/primitives/typography",
          description: "Connect with other developers",
        },
      ],
    },
    {
      label: "Company",
      
      items: [
        {
          title: "About",
          href: "/docs/primitives/alert-dialog",
          avatar: {
            icon: BookIcon,
          },
          description:
            "Learn about Speckit",
        },
        {
          title: "Careers",
          href: "/docs/primitives/hover-card",
          avatar: {
            icon: BriefcaseIcon,
          },
          description:
            "Come work with us",
        },
        {
          title: "Blog",
          href: "/docs/primitives/progress",
          avatar: {
            icon: BookIcon,
          },
          description:
            "Read about what we're up to",
        },
      
      ],
    },
    {
      label: "Customers",
      href: "/docs",
    },
    {
        label: "Pricing",
        href: "/docs",
    },
    // {
    //   label: "List",
    //   items: [
    //     {
    //       title: "Components",
    //       href: "#",
    //       description: "Browse all components in the library.",
    //     },
    //     {
    //       title: "Documentation",
    //       href: "#",
    //       description: "Learn how to use the library.",
    //     },
    //     {
    //       title: "Blog",
    //       href: "#",
    //       description: "Read our latest blog posts.",
    //     },
    //   ],
    // },
    // {
    //   label: "Simple",
    //   items: [
    //     {
    //       title: "Components",
    //       href: "#",
    //     },
    //     {
    //       title: "Documentation",
    //       href: "#",
    //     },
    //     {
    //       title: "Blocks",
    //       href: "#",
    //     },
    //   ],
    // },
    // {
    //   label: "With Avatar",
    //   items: [
    //     {
    //       title: "Backlog",
    //       href: "#",
    //       avatar: {
    //         icon: CircleHelpIcon,
    //       },
    //       className: "flex-row items-center gap-2",
    //     },
    //     {
    //       title: "To Do",
    //       href: "#",
    //       avatar: {
    //         icon: CircleIcon,
    //       },
    //       className: "flex-row items-center gap-2",
    //     },
    //     {
    //       title: "Done",
    //       href: "#",
    //       avatar: {
    //         icon: CircleCheckIcon,
    //       },
    //       className: "flex-row items-center gap-2",
    //     },
    //   ],
    // },
  ],
}

