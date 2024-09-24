"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, Pencil, Trash2, MoreVertical } from "lucide-react";

import { Button } from "~/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "~/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";

type HoverOverlayProps = {
  children: React.ReactNode;
  isVisible?: boolean;
  view?: {
    buttonLabel?: string;
    onClick?: () => void | Promise<void>;
  };
  edit?: {
    buttonLabel?: string;
    onClick?: () => void | Promise<void>;
  };
  destructive?: {
    alertTitle?: string;
    alertDescription?: string;
    alertButtonLabel?: string;
    buttonLabel?: string;
    onDelete?: () => void | Promise<void>;
    onConfirm?: () => void | Promise<void>;
  };
};

const defaultAlertTitle = "Are you sure you want to delete this item?";
const defaultAlertDescription =
  "This action cannot be undone. This will permanently delete the item.";
const defaultAlertButtonLabel = "Delete";

const ContextHoverOverlay = (props: HoverOverlayProps) => {
  const { children, view, edit, destructive, isVisible } = props;
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isOverlayVisible, setIsOverlayVisible] = useState(false);

  // Ensure only one child is passed
  const child = React.Children.only(children);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="group relative"
          initial={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.4 }}
          transition={{ duration: 1 }}
        >
          {child}
          <div className="absolute right-2 top-2 md:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {view && (
                  <DropdownMenuItem onClick={view.onClick}>
                    <Eye className="mr-2 h-4 w-4" />
                    {view.buttonLabel ?? "View"}
                  </DropdownMenuItem>
                )}
                {edit && (
                  <DropdownMenuItem onClick={edit.onClick}>
                    <Pencil className="mr-2 h-4 w-4" />
                    {edit.buttonLabel ?? "Edit"}
                  </DropdownMenuItem>
                )}
                {destructive && (
                  <DropdownMenuItem
                    onClick={() => setIsDeleteDialogOpen(true)}
                    className="text-destructive"
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    {destructive.buttonLabel ?? "Delete"}
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <motion.div
            className="absolute inset-0 flex hidden flex-col justify-between bg-black bg-opacity-50 p-4 opacity-0 transition-opacity group-hover:opacity-100 md:flex"
            initial={{ opacity: 0 }}
            animate={{ opacity: isOverlayVisible ? 1 : 0 }}
            onHoverStart={() => setIsOverlayVisible(true)}
            onHoverEnd={() => setIsOverlayVisible(false)}
          >
            <div className="flex justify-end space-x-2">
              {view && (
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={view.onClick}
                  className="text-white hover:bg-white hover:bg-opacity-20"
                >
                  <Eye className="h-4 w-4" />
                  {view.buttonLabel}
                </Button>
              )}
              {edit && (
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={edit.onClick}
                  className="text-white hover:bg-white hover:bg-opacity-20"
                >
                  <Pencil className="h-4 w-4" />
                  {edit.buttonLabel}
                </Button>
              )}
            </div>
            {destructive && (
              <div className="flex justify-center">
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => setIsDeleteDialogOpen(true)}
                  className="w-full"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  {destructive.buttonLabel}
                </Button>
              </div>
            )}
          </motion.div>

          <AlertDialog
            open={isDeleteDialogOpen}
            onOpenChange={setIsDeleteDialogOpen}
          >
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>
                  {destructive?.alertTitle ?? defaultAlertTitle}
                </AlertDialogTitle>
                <AlertDialogDescription>
                  {destructive?.alertDescription ?? defaultAlertDescription}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  onClick={async () => {
                    await destructive?.onConfirm?.();
                    setIsDeleteDialogOpen(false);
                  }}
                >
                  {destructive?.alertButtonLabel ?? defaultAlertButtonLabel}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ContextHoverOverlay;
