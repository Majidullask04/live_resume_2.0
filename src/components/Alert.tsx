import type { FC } from "react";
import { motion } from "motion/react";
import type { AlertProps } from "../types";

const alertVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.8 },
  visible: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -50, scale: 0.8 },
};

export const Alert: FC<AlertProps> = ({ type, text }) => {
  const isDanger = type === "danger";

  return (
    <motion.div
      className="fixed bottom-5 right-5 z-50 flex items-center justify-center"
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={alertVariants}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <div
        className={`flex items-center rounded-md p-5 leading-none text-indigo-100 lg:inline-flex lg:rounded-full ${
          isDanger ? "bg-red-800" : "bg-royal"
        }`}
      >
        <p
          className={`mr-3 flex rounded-full px-2 py-1 text-xs font-semibold uppercase ${
            isDanger ? "bg-red-500" : "bg-lavender"
          }`}
        >
          {isDanger ? "Failed" : "Success"}
        </p>
        <p className="mr-2 text-left">{text}</p>
      </div>
    </motion.div>
  );
};
