import { clsx, type ClassValue } from "clsx";
import moment from "moment";
import slugifylib from "slugify";
import { twMerge } from "tailwind-merge";

import { ProjectStatus } from "~/server/db/schema";
import { type ProjectStatusType } from "~/types";

/**
 * Merge class names
 * @param inputs - The class names to merge
 * @example ["text-red-500", "bg-blue-500"] -> "text-red-500 bg-blue-500"
 * @returns The merged class names
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Pluralize a time unit
 * @param time - The time to pluralize
 * @param unit - The unit to pluralize
 * @example 1 day -> "1 day"
 * @returns The pluralized time unit
 */
export const pluralize = (
  time: number,
  unit: "day" | "d" | "hour" | "hr" | "min" | "minute" | "sec" | "second",
) => {
  if (time === 1) {
    return `${unit}`;
  } else {
    if (unit === "d") {
      return `${unit}`;
    }
    return `${unit}s`;
  }
};

/**
 * Check if a date is in the past
 * @param date - The date to check
 * @example new Date() -> false
 * @returns True if the date is in the past, false otherwise
 */
export const isDatePast = (date: string) => moment(date).isBefore(moment());

/**
 * Check if a date is in the future
 * @param date - The date to check
 * @example new Date() -> false
 * @returns True if the date is in the future, false otherwise
 */
export const isDateFuture = (date: Date) => moment(date).isAfter(moment());

/**
 * Convert a date to a local date
 * @param date - The date to convert
 * @example new Date() -> "Monday, June 10, 2024"
 * @returns The date as a string
 */
export const localDate = (date: Date) => moment(date).local();

/**
 * Get the time left between two dates
 * @param date - The target date to calculate the time left from
 * @example new Date() -> 0
 * @returns The time left between the current date and the target date
 */
export const getTimeLeft = (date: Date): [number, string] => {
  const now = moment().local();
  const end = moment(date).local();

  const duration = moment.duration(end.diff(now));
  const days = duration.asDays();
  const hours = duration.asHours();
  const minutes = duration.asMinutes();
  const seconds = duration.asSeconds();

  const _days = Math.floor(days);
  const _hours = Math.floor(hours);
  const _minutes = Math.floor(minutes);
  const _seconds = Math.floor(seconds);

  if (_days > 0) {
    return [_days, pluralize(_days, "day")];
  } else if (_hours > 0) {
    return [_hours, pluralize(_hours, "hour")];
  } else if (_minutes > 0) {
    return [_minutes, pluralize(_minutes, "minute")];
  } else {
    return [_seconds, pluralize(_seconds, "second")];
  }
};

/**
 * Calculate the number of days between two dates
 * @param startDate - The start date
 * @param endDate - The end date
 * @example new Date() -> 0
 * @returns The number of days between the start date and the end date
 */
export const calculateDaysBetween = (startDate: Date, endDate: Date) => {
  const start = moment(startDate);
  const end = moment(endDate);
  return end.diff(start, "days");
};

/**
 * Calculate the number of days between two dates
 * @param endDate - The target date to calculate the days from
 * @example new Date() -> 0
 * @returns The number of days between the current date and the target date
 */
export const calculateDays = (endDate: Date) => {
  const start = moment(new Date());
  const end = moment(endDate);
  const days = end.diff(start, "days");
  return days;
};

/**
 * Calculate the number of hours between two dates
 * @param targetDate - The target date to calculate the hours from
 * @example new Date() -> 0
 * @returns The number of hours between the current date and the target date
 */
export const calculateHours = (targetDate: Date) => {
  const start = moment(new Date());
  const end = moment(targetDate);
  const hours = end.diff(start, "hours");
  return hours;
};

/**
 * Add two dates
 * @param date1 - The first date
 * @param date2 - The second date
 * @example new Date() -> "Monday, June 10, 2024"
 * @returns The date as a string
 */
export const addDates = (date1: Date, date2: Date) => {
  const date = new Date(date1.getTime() + date2.getTime());
  return date;
};

/**
 * Get the current year
 * @returns The current year
 */
export const getCurrentYear = () => {
  const date = new Date();
  return date.getFullYear();
};

/**
 * Get the current hour
 * @returns The current hour
 */
export const getCurrentHour = () => {
  const date = new Date();
  return date.getHours();
};

/**
 * Print a date as a string in the user's locale
 * @param date - The date to print
 * @param options - The options to pass to the date formatter
 * @example new Date() -> "Monday, June 10, 2024"
 * @returns The date as a string
 */
export const printLocalDateString = (
  date: Date,
  options?: Intl.DateTimeFormatOptions,
) => {
  const _options: Intl.DateTimeFormatOptions = options ?? {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return date.toLocaleDateString("en-US", _options);
};

/**
 * Get the number of days left between now and the end date
 * @param endDate - The end date
 * @example new Date() -> 0
 * @returns The number of days left between the current date and the end date
 */
export const getDaysLeft = (endDate: Date) => {
  const end = moment(endDate);
  const start = moment(new Date());
  const days = end.diff(start, "days");
  return days;
};

/**
 * Get the initials of a name
 * @param name - The name to get the initials from
 * @example "John Doe" -> "JD"
 * @returns The initials of the name
 */
export const getInitials = (name: string) => {
  const names = name.split(" ");
  const initials = names
    .map((n) => n[0])
    .join("")
    .slice(0, 3);
  return initials;
};

/**
 * Convert MB to bytes
 * @param mb - The number of MB to convert
 * @example 1 MB -> 1048576 bytes
 * @returns The number of bytes
 */
export const MBtoBytes = (mb: number) => mb * 1024 * 1024;

/**
 * Convert bytes to MB
 * @param bytes - The number of bytes to convert
 * @example 1048576 bytes -> 1 MB
 * @returns The number of MB
 */
export const bytesToMB = (bytes: number) => bytes / 1024 / 1024;

/**
 * Format a number with commas
 * @param number - The number to format
 * @example 1000 -> "1,000"
 * @returns The formatted number
 */
export const formatNumber = (number: number) =>
  Intl.NumberFormat("en-US").format(number);

/**
 * Format a status string
 * @param status - The status to format
 * @example "PENDING" -> "Pending"
 * @example "REVISION_NEEDED" -> "Revision Needed"
 * @returns The formatted status
 */
export const formatStatus = (status: string) => {
  return status
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

/**
 * Format a number into a currency string
 * @param number - The number to format
 * @example 1000 -> "$1,000"
 * @returns The formatted number as string
 */
export const formatCurrency = (number: number) =>
  Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(number);

/**
 * Convert an object to FormData
 * @param obj - The object to convert to FormData
 * @example { name: "John", age: "20" } -> FormData { name: "John", age: "20" }
 * @returns The FormData object
 */
export const toFormData = (obj: Record<string, unknown>) => {
  const formData = new FormData();
  Object.entries(obj).forEach(([key, value]) => {
    if (typeof value === "string") {
      formData.append(key, value);
    } else if (typeof value === "number") {
      formData.append(key, value.toString());
    } else if (value instanceof Date) {
      formData.append(key, value.toISOString());
    }

    // if the value isn't a string, number or date, ignore it
  });
  return formData;
};

/**
 * Slugify a string
 * @param item - The string to slugify
 * @param counter - The number to append to the end of the slug if it is a duplicate
 * @example "My Project" -> "my-project"
 * @example "My Project" -> "my-project-1" if "my-project" already exists
 * @returns The slugified string
 */
export const slugify = (item: string, counter?: number) => {
  let slug = slugifylib(`${item}`, {
    lower: true,
    strict: true,
    remove: /[*+~.()'"!:@]/g,
  });

  if (counter !== undefined && counter > 0) {
    slug = slugifylib(`${item}-${counter}`, {
      lower: true,
      strict: true,
      remove: /[*+~.()'"!:@]/g,
    });
  }

  return slug;
};

/**
 * Get a value from localStorage
 * @param key - The key to get the value from
 * @example "name" -> "John"
 * @returns The value from localStorage or null if it doesn't exist
 */
export const getLocalStorage = (key: string) => {
  if (typeof window !== "undefined") {
    return localStorage.getItem(key);
  }
  return null;
};

/**
 * Set a value in localStorage
 * @param key - The key to set the value for
 * @param value - The value to set
 * @example "name" -> "John"
 */
export const setLocalStorage = (key: string, value: string) => {
  if (typeof window !== "undefined") {
    localStorage.setItem(key, value);
  }
};

export const getStatusBadgeVariant = (status: ProjectStatusType) => {
  switch (status) {
    case ProjectStatus.LIVE:
    case ProjectStatus.FUNDED:
      return "default";
    case ProjectStatus.PENDING:
    case ProjectStatus.SUBMITTED:
    case ProjectStatus.APPROVED:
      return "secondary";
    case ProjectStatus.REVISION_NEEDED:
    case ProjectStatus.CANCELLED:
    case ProjectStatus.NOT_FUNDED:
      return "destructive";
    case ProjectStatus.DRAFT:
      return "outline";
    default:
      return "default";
  }
};
