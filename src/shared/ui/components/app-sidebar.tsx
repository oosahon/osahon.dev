import * as React from "react";
import { GalleryVerticalEnd } from "lucide-react";

import { Tree, type TreeViewElement } from "@/shared/ui/components/file-tree";
import { SidebarOptInForm } from "@/shared/ui/components/sidebar-opt-in-form";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/shared/ui/components/sidebar";
import { AnimatedThemeToggler } from "@/shared/ui/components/animated-theme-toggler";

const siteTree: TreeViewElement[] = [
  {
    id: ".agent",
    name: ".agent",
    type: "folder",
    children: [
      {
        id: "agent",
        name: "agent",
        type: "folder",
        children: [],
      },
    ],
  },
  {
    id: "bin",
    name: "bin",
    type: "folder",
    children: [
      { id: "fetch-posts", name: "fetch-posts", type: "folder", children: [] },
    ],
  },
  {
    id: "src",
    name: "src",
    type: "folder",
    children: [
      {
        id: "posts",
        name: "posts",
        type: "folder",
        children: [
          {
            id: "posts-articles",
            name: "articles",
            type: "folder",
            children: [],
          },
          { id: "posts-videos", name: "videos", type: "folder", children: [] },
        ],
      },
      { id: "experience", name: "experience", type: "folder", children: [] },
      { id: "tools", name: "tools", type: "folder", children: [] },
    ],
  },

  {
    id: "blog",
    name: "README.md",
    type: "file",
    isSelectable: true,
  },
];

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="#">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <GalleryVerticalEnd className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-medium">Documentation</span>
                  <span className="">v1.0.0</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <Tree
          className="h-full p-3 text-lg"
          elements={siteTree}
          initialExpandedItems={["posts"]}
          sort="none"
        />
      </SidebarContent>
      <SidebarFooter>
        <div className="p-1">
          <SidebarOptInForm />
        </div>

        <div className="flex items-center justify-center p-3">
          <AnimatedThemeToggler />
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
