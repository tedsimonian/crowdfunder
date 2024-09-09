import { clsx, type ClassValue } from "clsx";
import moment from "moment";
import slugifylib from "slugify";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// pluralize time unit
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

// check if date is in the past
export const isDatePast = (date: string) => moment(date).isBefore(moment());

// check if date is in the future
export const isDateFuture = (date: Date) => moment(date).isAfter(moment());

// convert date object to local time date object
export const localDate = (date: Date) => moment(date).local();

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

export const calculateDaysBetween = (startDate: Date, endDate: Date) => {
  const start = moment(startDate);
  const end = moment(endDate);
  return end.diff(start, "days");
};

export const calculateDays = (endDate: Date) => {
  const start = moment(new Date());
  const end = moment(endDate);
  const days = end.diff(start, "days");
  return days;
};

export const calculateHours = (targetDate: Date) => {
  const start = moment(new Date());
  const end = moment(targetDate);
  const hours = end.diff(start, "hours");
  return hours;
};

export const addDates = (date1: Date, date2: Date) => {
  const date = new Date(date1.getTime() + date2.getTime());
  return date;
};

export const getCurrentYear = () => {
  const date = new Date();
  return date.getFullYear();
};

export const getCurrentHour = () => {
  const date = new Date();
  return date.getHours();
};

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

export const getInitials = (name: string) => {
  const names = name.split(" ");
  const initials = names
    .map((n) => n[0])
    .join("")
    .slice(0, 3);
  return initials;
};

export const MBtoBytes = (mb: number) => mb * 1024 * 1024;
export const bytesToMB = (bytes: number) => bytes / 1024 / 1024;

// format number with commas
export const formatNumber = (number: number) =>
  Intl.NumberFormat("en-US").format(number);

// format number to currency without cents
export const formatCurrency = (number: number) =>
  Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(number);

export const toFormData = (obj: Record<string, string>) => {
  const formData = new FormData();
  Object.entries(obj).forEach(([key, value]) => {
    formData.append(key, value);
  });
  return formData;
};

export const slugify = (item: string, isDuplicate?: boolean) => {
  let slug = slugifylib(`${item}`, {
    lower: true,
    strict: true,
    remove: /[*+~.()'"!:@]/g,
  });

  if (isDuplicate) {
    slug = slugifylib(`${item}-${crypto.randomUUID()}`, {
      lower: true,
      strict: true,
      remove: /[*+~.()'"!:@]/g,
    });
  }

  return slug;
};

export const getLocalStorage = (key: string) => {
  if (typeof window !== "undefined") {
    return localStorage.getItem(key);
  }
  return null;
};

export const setLocalStorage = (key: string, value: string) => {
  if (typeof window !== "undefined") {
    localStorage.setItem(key, value);
  }
};
