import type { IconName } from "@/components/ui/Icon";

export type Service = {
  /** Message key under `services.items.<id>` */
  id: string;
  icon: IconName;
};

/**
 * The 23 services offered by AZ TRUST SERT.
 * Titles and descriptions live in messages/{locale}.json under `services.items`.
 */
export const services: Service[] = [
  { id: "mobile", icon: "smartphone" },
  { id: "antenna", icon: "antenna" },
  { id: "ats", icon: "switchboard" },
  { id: "electric", icon: "bolt" },
  { id: "management", icon: "sliders" },
  { id: "cable", icon: "cable" },
  { id: "computer", icon: "monitorShield" },
  { id: "cooling", icon: "fan" },
  { id: "camera", icon: "camera" },
  { id: "gps", icon: "gps" },
  { id: "modem", icon: "modem" },
  { id: "satellite", icon: "satellite" },
  { id: "radio", icon: "radio" },
  { id: "network", icon: "network" },
  { id: "control", icon: "gauge" },
  { id: "optical", icon: "optical" },
  { id: "amplifier", icon: "amplifier" },
  { id: "carRf", icon: "car" },
  { id: "radar", icon: "radar" },
  { id: "module", icon: "chip" },
  { id: "ipSwitching", icon: "ipSwitch" },
  { id: "radioRelay", icon: "relay" },
  { id: "baseStation", icon: "tower" },
];

/** The six services featured on the home page. */
export const featuredServiceIds = [
  "mobile",
  "radio",
  "electric",
  "network",
  "satellite",
  "baseStation",
] as const;
