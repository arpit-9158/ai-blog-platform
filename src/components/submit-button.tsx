"use client";

import { motion } from "framer-motion";
import { useFormStatus } from "react-dom";

export function SubmitButton({
  children,
  pendingLabel = "Working...",
  className = "",
}: {
  children: React.ReactNode;
  pendingLabel?: string;
  className?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <motion.button
      className={className}
      disabled={pending}
      type="submit"
      whileHover={pending ? undefined : { y: -1 }}
      whileTap={pending ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.18 }}
    >
      {pending ? pendingLabel : children}
    </motion.button>
  );
}
