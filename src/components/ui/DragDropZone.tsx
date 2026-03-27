"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface DragDropZoneProps {
  selectedItems: string[];
  onRemove: (title: string) => void;
  onDrop: (title: string) => void;
}

export default function DragDropZone({
  selectedItems,
  onRemove,
  onDrop,
}: DragDropZoneProps) {
  const [isDragOver, setIsDragOver] = useState(false);

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault();
    setIsDragOver(true);
  }

  function handleDragLeave() {
    setIsDragOver(false);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragOver(false);
    const text = e.dataTransfer.getData("text/plain");
    if (text) onDrop(text);
  }

  return (
    <motion.div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      animate={{
        borderColor: isDragOver ? "rgba(139, 92, 246, 0.6)" : "rgba(255, 255, 255, 0.1)",
        backgroundColor: isDragOver ? "rgba(139, 92, 246, 0.08)" : "rgba(255, 255, 255, 0.02)",
      }}
      className="min-h-[120px] rounded-2xl border-2 border-dashed p-4 transition-colors"
    >
      {selectedItems.length === 0 ? (
        <div className="flex items-center justify-center h-full min-h-[88px] text-white/25 text-sm">
          <p>Drag titles here or search above</p>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          <AnimatePresence mode="popLayout">
            {selectedItems.map((title) => (
              <motion.div
                key={title}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/10 text-sm text-white group"
              >
                <span>{title}</span>
                <button
                  onClick={() => onRemove(title)}
                  className="w-5 h-5 rounded-full bg-white/10 hover:bg-red-500/30 flex items-center justify-center text-white/40 hover:text-red-300 transition-colors text-xs cursor-pointer"
                >
                  ×
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
}
