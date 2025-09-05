import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
export const validateEmail = (email: string) => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (!emailRegex.test(email)) {
    return "Invalid email format";
  }

  if (email.length > 254) {
    return "Email is too long";
  }

  return undefined;
};

export const composeFormValidation = (
  ...validators: ((value: string) => string | undefined)[]
) => {
  return (value: string) =>
    validators.reduce(
      (error: string | undefined, validator) => error || validator(value),
      undefined
    );
};

export abstract class FormValidators {
  static required(value: string) {
    return value ? undefined : "Required";
  }
}

/**
 * Maps role values to their display names
 */
export function getRoleDisplayName(role: string): string {
  const roleMap: Record<string, string> = {
    'api_user': 'API User',
    'domain_admin': 'Domain Admin',
    'workspace_admin': 'Workspace Admin'
  };
  
  return roleMap[role] || role;
}
