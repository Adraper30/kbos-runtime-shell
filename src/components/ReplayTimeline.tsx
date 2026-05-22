"use client";

import { motion } from "framer-motion";

type Props = {
  timestamp: string;
  action: string;
  continuity: string;
};

export default function ReplayTimeline(props: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="rounded-xl border border-zinc-800 bg-zinc-950 p-4"
    >
      <div className="text-xs text-zinc-500">
        {props.timestamp}
      </div>

      <div className="mt-2 text-base font-medium text-zinc-100">
        {props.action}
      </div>

      <div className="mt-2 text-sm text-zinc-400">
        Continuity: {props.continuity}
      </div>
    </motion.div>
  );
}
