import React, { ReactNode } from 'react';
import { motion, useReducedMotion, Variants } from 'motion/react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  amount?: number | 'some' | 'all';
  once?: boolean;
  key?: React.Key;
  id?: string;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
}

export const elegantEase = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  className = '',
  delay = 0,
  duration = 0.7,
  yOffset = 24,
  amount = 0.15,
  once = true,
  id,
  onClick,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div id={id} className={className} onClick={onClick}>{children}</div>;
  }

  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{
        duration,
        delay,
        ease: elegantEase,
      }}
      className={className}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  delayChildren?: number;
  staggerChildren?: number;
  amount?: number | 'some' | 'all';
  once?: boolean;
  key?: React.Key;
  id?: string;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
}

export function StaggerContainer({
  children,
  className = '',
  delayChildren = 0.1,
  staggerChildren = 0.1,
  amount = 0.15,
  once = true,
  id,
  onClick,
}: StaggerContainerProps) {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: shouldReduceMotion ? 0 : delayChildren,
        staggerChildren: shouldReduceMotion ? 0 : staggerChildren,
      },
    },
  };

  return (
    <motion.div
      id={id}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      className={className}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  yOffset?: number;
  duration?: number;
  key?: React.Key;
  id?: string;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
}

export function StaggerItem({
  children,
  className = '',
  yOffset = 20,
  duration = 0.6,
  id,
  onClick,
}: StaggerItemProps) {
  const shouldReduceMotion = useReducedMotion();

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : yOffset },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.2 : duration,
        ease: elegantEase,
      },
    },
  };

  return (
    <motion.div id={id} variants={itemVariants} className={className} onClick={onClick}>
      {children}
    </motion.div>
  );
}

