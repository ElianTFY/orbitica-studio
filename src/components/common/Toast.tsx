"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ToastProps {
  show: boolean;
  type?: "success" | "error";
  title: string;
  message: string;
  onClose: () => void;
}

export function Toast({
  show,
  type = "success",
  title,
  message,
  onClose,
}: ToastProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-6 right-6 z-50 max-w-md w-[calc(100vw-3rem)]"
          role="status"
          aria-live="polite"
        >
          <div
            className={cn(
              "p-4 rounded-2xl border shadow-2xl flex items-start gap-3.5 backdrop-blur-xl bg-[var(--bg-surface)]",
              type === "success"
                ? "border-emerald-500/40 shadow-[0_10px_35px_rgba(16,185,129,0.15)]"
                : "border-red-500/40 shadow-[0_10px_35px_rgba(239,68,68,0.15)]"
            )}
          >
            <div className="shrink-0 mt-0.5">
              {type === "success" ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-500" />
              )}
            </div>
            <div className="flex-1 pr-2">
              <h4 className="text-sm font-semibold text-[var(--text-primary)]">{title}</h4>
              <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                {message}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
              aria-label="Cerrar notificación"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
