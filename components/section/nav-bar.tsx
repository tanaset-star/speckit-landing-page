"use client";

import * as React from "react";
import Link from "next/link";

import { useIsMobile } from "@/hooks/use-mobile";
import { navigationConfig } from "@/lib/navigation-config";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "../ui/button";
import { ChevronRightIcon } from "lucide-react";
import { useIsScrollTop } from "@/hooks/use-scroll-top";

type AvatarConfig = {
  src?: string;
  alt?: string;
  fallback?: string;
  icon?: React.ComponentType<{ className?: string }>;
};

function NavigationAvatar({
  avatar,
  title,
  className,
}: {
  avatar: AvatarConfig;
  title?: string;
  className?: string;
}) {
  const getFallbackContent = () => {
    if (avatar.icon) {
      return <avatar.icon className="h-4 w-4 " />;
    }
    if (avatar.fallback) {
      return avatar.fallback;
    }
    return title
      ? title
          .split(" ")
          .map((n) => n[0])
          .join("")
          .toUpperCase()
          .slice(0, 2)
      : "?";
  };

  return (
    <Avatar
      className={className || "h-8 w-8 shrink-0 rounded-lg bg-background"}
    >
      {avatar.src && (
        <AvatarImage src={avatar.src} alt={avatar.alt || title || ""} />
      )}
      <AvatarFallback className="rounded-lg bg-background">
        {getFallbackContent()}
      </AvatarFallback>
    </Avatar>
  );
}

function NavigationItemContent({
  title,
  description,
}: {
  title?: string;
  description?: string | React.ReactNode;
}) {
  return (
    <div>
      {title && <div className="font-medium">{title}</div>}
      {description && (
        <div className="text-muted-foreground">{description}</div>
      )}
    </div>
  );
}

function MenuContentItem({
  item,
  showDescription = true,
  linkClassName,
}: {
  item: {
    title: string;
    href: string;
    description?: string;
    avatar?: AvatarConfig;
    className?: string;
  };
  showDescription?: boolean;
  linkClassName?: string;
}) {
  const avatar = item.avatar;
  const className =
    linkClassName ||
    item.className ||
    (avatar ? "flex flex-row items-center gap-2" : undefined);

  return (
    <NavigationMenuLink asChild>
      <Link href={item.href || "#"} className={className}>
        {avatar && <NavigationAvatar avatar={avatar} title={item.title} />}
        <NavigationItemContent
          title={item.title}
          description={showDescription ? item.description : undefined}
        />
      </Link>
    </NavigationMenuLink>
  );
}

export function NavigationMenuDemo() {
  const isMobile = useIsMobile();
  const isAtTop = useIsScrollTop();
  return (
    <div
      className={`px-6 transition-all duration-300 fixed left-0 top-0 w-full z-100 bg-background/50 ${
        isAtTop
          ? " py-4 "
          : "py-3 border-b-[0.5px] border-muted backdrop-blur-lg"
      }`}
    >
      <div className="flex items-center gap-6 max-w-7xl mx-auto justify-between">
        <div className="flex items-center gap-6">
          <Button variant="glow" className="text-base font-medium">
            Speckit
          </Button>
          <NavigationMenu viewport={isMobile}>
            <NavigationMenuList className="flex-wrap">
              {navigationConfig.menus.map((menu) => {
                // Menu with href only (simple link)
                if (menu.href && !menu.items) {
                  return (
                    <NavigationMenuItem key={menu.label}>
                      <NavigationMenuLink
                        asChild
                        className={
                          navigationMenuTriggerStyle() +
                          " text-base font-medium hover:bg-transparent bg-transparent"
                        }
                      >
                        <Link href={menu.href}>{menu.label}</Link>
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  );
                }

                // Menu with items (dropdown)
                if (
                  menu.items &&
                  Array.isArray(menu.items) &&
                  menu.items.length > 0
                ) {
                  const hasFeatured = menu.featured?.href;
                  const hasAvatarItems = menu.items.some(
                    (item) => "avatar" in item && item.avatar
                  );

                  return (
                    <NavigationMenuItem
                      key={menu.label}
                      className={
                        menu.label === "List" ||
                        menu.label === "Simple" ||
                        menu.label === "With Avatar"
                          ? "hidden md:block"
                          : undefined
                      }
                    >
                      <NavigationMenuTrigger className="text-base font-medium hover:bg-transparent focus:bg-transparent bg-transparent data-[state=open]:bg-transparent data-[state=open]:hover:bg-transparent">
                        {menu.label}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        {hasFeatured ? (
                          <ul className="grid gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                            <li className="row-span-3">
                              <NavigationMenuLink asChild>
                                <Link
                                  className="from-muted/50 to-muted flex h-full w-full flex-col justify-end rounded-md bg-linear-to-b p-4 no-underline outline-hidden transition-all duration-200 select-none focus:shadow-md md:p-6"
                                  href={menu.featured!.href!}
                                >
                                  {menu.featured!.title && (
                                    <div className="mb-2 text-lg font-medium sm:mt-4">
                                      {menu.featured!.title}
                                    </div>
                                  )}
                                  {menu.featured!.description && (
                                    <p className="text-muted-foreground text-sm leading-tight">
                                      {menu.featured!.description}
                                    </p>
                                  )}
                                </Link>
                              </NavigationMenuLink>
                            </li>
                            {menu.items.map((item) => {
                              const avatar =
                                "avatar" in item ? item.avatar : undefined;
                              return (
                                <ListItem
                                  key={item.href || item.title}
                                  href={item.href}
                                  title={item.title}
                                  avatar={avatar}
                                  className={
                                    "avatar" in item
                                      ? item.className
                                      : undefined
                                  }
                                >
                                  {item.description}
                                </ListItem>
                              );
                            })}
                          </ul>
                        ) : hasAvatarItems ? (
                          <ul className="grid w-[300px] gap-4">
                            <li>
                              {menu.items.map((item) => {
                                const avatar =
                                  "avatar" in item ? item.avatar : undefined;
                                if (!avatar) return null;
                                return (
                                  <MenuContentItem
                                    key={item.title || item.href}
                                    item={{
                                      title: item.title,
                                      href: item.href || "#",
                                      description: item.description,
                                      avatar,
                                      className:
                                        "avatar" in item && item.className
                                          ? item.className
                                          : "flex flex-row items-center gap-2",
                                    }}
                                  />
                                );
                              })}
                            </li>
                          </ul>
                        ) : menu.items.length <= 3 &&
                          !menu.items[0]?.description &&
                          !menu.items.some(
                            (item) => "avatar" in item && item.avatar
                          ) ? (
                          <ul className="grid w-[200px] gap-4">
                            <li>
                              {menu.items.map((item) => (
                                <NavigationMenuLink
                                  key={item.title || item.href}
                                  asChild
                                >
                                  <Link href={item.href || "#"}>
                                    {item.title}
                                  </Link>
                                </NavigationMenuLink>
                              ))}
                            </li>
                          </ul>
                        ) : (
                          <ul className="grid w-[300px] gap-4">
                            <li>
                              {menu.items.map((item) => {
                                const avatar =
                                  "avatar" in item ? item.avatar : undefined;
                                return (
                                  <MenuContentItem
                                    key={item.title || item.href}
                                    item={{
                                      title: item.title,
                                      href: item.href || "#",
                                      description: item.description,
                                      avatar,
                                      className:
                                        avatar &&
                                        "avatar" in item &&
                                        item.className
                                          ? item.className
                                          : avatar
                                          ? "flex flex-row items-center gap-2"
                                          : undefined,
                                    }}
                                  />
                                );
                              })}
                            </li>
                          </ul>
                        )}
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  );
                }

                // Menu with label but no items (empty dropdown)
                return (
                  <NavigationMenuItem key={menu.label}>
                    <NavigationMenuTrigger className="text-base font-medium">
                      {menu.label}
                    </NavigationMenuTrigger>
                  </NavigationMenuItem>
                );
              })}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
        <div className="flex items-center gap-6">
          <Button className="flex items-center gap-2">
            <ChevronRightIcon className="w-4 h-4" />
            Start to build
          </Button>
        </div>
      </div>
    </div>
  );
}

function ListItem({
  title,
  children,
  href,
  avatar,
  className,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & {
  href: string;
  avatar?: AvatarConfig;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link
          href={href}
          className={
            avatar ? className || "flex flex-row items-center gap-2" : undefined
          }
        >
          {avatar && <NavigationAvatar avatar={avatar} title={title} />}
          <div className="flex flex-col gap-1">
            <div className="text-sm leading-none font-medium">{title}</div>
            {children && (
              <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">
                {children}
              </p>
            )}
          </div>
        </Link>
      </NavigationMenuLink>
    </li>
  );
}
