import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const $ = (selector: string, context = document) => context.querySelector(selector);

export const $$ = (selector: string, context = document) => context.querySelectorAll(selector);
