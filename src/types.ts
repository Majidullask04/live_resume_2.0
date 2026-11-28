import type { CSSProperties, HTMLAttributes, RefObject } from "react";

export interface ProjectTag {
  id: number;
  name: string;
}

export interface PortfolioProject {
  id: number;
  title: string;
  category: string;
  description: string;
  subDescription: string[];
  href: string;
  repo?: string;
  image?: string;
  live?: boolean;
  accent: string;
  tags: ProjectTag[];
}

export interface SocialLink {
  name: string;
  href: string;
  icon: string;
}

export interface ExperienceItem {
  title: string;
  job: string;
  date: string;
  contents: string[];
}

export interface RecognitionItem {
  name: string;
  role: string;
  body: string;
  initials: string;
  accent: string;
  status: string;
}

export type ServiceIcon = "code" | "cloud" | "shield" | "git";

export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: ServiceIcon;
  bullets: string[];
}

export interface Stat {
  value: string;
  label: string;
}

export interface ProjectDetailsProps extends PortfolioProject {
  closeModal: () => void;
}

export interface AlertProps {
  type: "success" | "danger";
  text: string;
}

export interface FlipWordsProps {
  words: string[];
  duration?: number;
  className?: string;
}

export interface MarqueeProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  children?: React.ReactNode;
  vertical?: boolean;
  repeat?: number;
}

export interface ParticlesProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
  quantity?: number;
  staticity?: number;
  ease?: number;
  size?: number;
  refresh?: boolean;
  color?: string;
  vx?: number;
  vy?: number;
}

export interface AstronautProps {
  scale?: number;
  position?: [number, number, number];
}

export interface GlobeKey {
  x: number;
  y: number;
  scale: number;
  presence: number;
}

export interface SectionKey extends GlobeKey {
  id: string;
  at: number;
}

export interface Orbit {
  readonly axis: readonly [number, number, number];
  readonly speed: number;
  readonly phase: number;
  readonly dir: number;
  readonly radius: number;
}

export interface PlaneBasis {
  u: import("three").Vector3;
  v: import("three").Vector3;
}

export interface GlobeSceneProps {
  count: number;
  paused: boolean;
  compact: boolean;
}

export interface ContactFormData {
  name: string;
  email: string;
  budget: string;
  message: string;
}

export type ContactField = keyof ContactFormData;

export type AlertType = "success" | "danger";

export interface AlertState {
  visible: boolean;
  type: AlertType;
  message: string;
}

export interface FloatingFieldProps {
  id: ContactField;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
  textarea?: boolean;
  autoComplete?: string;
}

export interface BudgetFieldProps {
  value: string;
  onChange: (value: string) => void;
}

export interface ContactInfoCardProps {
  icon: string;
  label: string;
  value: string;
  href?: string;
  gradient: string;
}

export interface SectionHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  hint?: [string, string];
  className?: string;
}

export interface DelayStyle {
  animationDelay: string;
}

export type DelayFactory = (seconds: number) => CSSProperties;

export interface SceneActiveOptions {
  whenVisible?: RefObject<Element | null>;
}
