import { Button } from "@/components/ui/button";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { Separator } from "@/components/ui/separator";
import {
  Copy,
  Type,
  Download,
  Eye,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type ContextMenuItemConfig = {
  type: "item";
  label: string;
  icon?: LucideIcon;
};

type ContextMenuSeparatorConfig = {
  type: "separator";
};

type ContextMenuConfigItem = ContextMenuItemConfig | ContextMenuSeparatorConfig;

const contextMenuConfig: ContextMenuConfigItem[] = [
  { type: "item", label: "Copy icon as SVG", icon: Copy },
  { type: "item", label: "Copy wordmark as SVG", icon: Type },
  { type: "item", label: "Download brand assets", icon: Download },
  { type: "separator" },
  { type: "item", label: "View all brand assets", icon: Eye },
];

function Logo() {
  return (
    <ContextMenu>
      <ContextMenuTrigger>
        <Button variant="glow" className="text-base font-medium p-0">
          SpecKit
        </Button>
      </ContextMenuTrigger>
      <ContextMenuContent>
        {contextMenuConfig.map((item, index) => {
          if (item.type === "separator") {
            return <Separator key={`separator-${index}`} />;
          }
          const Icon = item.icon;
          return (
            <ContextMenuItem key={`item-${index}`}>
              {Icon && <Icon className="mr-2 h-4 w-4" />}
              {item.label}
            </ContextMenuItem>
          );
        })}
      </ContextMenuContent>
    </ContextMenu>
  );
}

export default Logo;
