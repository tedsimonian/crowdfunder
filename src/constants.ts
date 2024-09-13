export const oneDayInSeconds = 60 * 60 * 24;
export const companyName = "Fundmeister";

// 5% fee for each project successfully funded
export const fundmeisterFee = 0.05;

export enum ProjectStatusColor {
  PENDING = "bg-yellow-500",
  DRAFT = "bg-pink-500",
  SUBMITTED = "bg-cyan-500",
  REVISION_NEEDED = "bg-orange-500",
  APPROVED = "bg-indigo-500",
  CANCELLED = "bg-red-500",
  FUNDED = "bg-black",
  NOT_FUNDED = "bg-gray-500",
  LIVE = "bg-green-500",
}

export enum PaymentStatusColor {
  PROCESSING = "bg-yellow-100 text-yellow-800",
  SUCCESS = "bg-green-100 text-green-800",
  FAILED = "bg-gray-100 text-gray-800",
  CANCELLED = "bg-red-100 text-red-800",
}
