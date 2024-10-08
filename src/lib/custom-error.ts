export type ErrorDetails = {
  type: ErrorType;
  message: string;
  statusCode: number;
};

export enum ErrorType {
  NOT_FOUND = "NOT_FOUND",
  UNAUTHORIZED = "UNAUTHORIZED",
  FORBIDDEN = "FORBIDDEN",
  INTERNAL_SERVER_ERROR = "INTERNAL_SERVER_ERROR",
  BAD_REQUEST = "BAD_REQUEST",
  SIGN_IN_REQUIRED = "SIGN_IN_REQUIRED",
  PROJECT_CREATION_FAILED = "PROJECT_CREATION_FAILED",
  PROJECT_DELETION_FAILED = "PROJECT_DELETION_FAILED",
  PROJECT_NOT_FOUND = "PROJECT_NOT_FOUND",
  PROJECT_BAD_STATUS = "PROJECT_BAD_STATUS",
  IMAGE_NOT_FOUND = "IMAGE_NOT_FOUND",
  IMAGE_CREATION_FAILED = "IMAGE_CREATION_FAILED",
  INSERT_IMAGE_TO_PROJECT = "INSERT_IMAGE_TO_PROJECT",
}

export const ERRORS: Record<ErrorType, ErrorDetails> = {
  [ErrorType.NOT_FOUND]: {
    type: ErrorType.NOT_FOUND,
    message: "The requested resource was not found.",
    statusCode: 404,
  },
  [ErrorType.UNAUTHORIZED]: {
    type: ErrorType.UNAUTHORIZED,
    message: "You are not authorized to access this resource.",
    statusCode: 401,
  },
  [ErrorType.FORBIDDEN]: {
    type: ErrorType.FORBIDDEN,
    message: "You do not have permission to access this resource.",
    statusCode: 403,
  },
  [ErrorType.INTERNAL_SERVER_ERROR]: {
    type: ErrorType.INTERNAL_SERVER_ERROR,
    message: "An internal server error occurred.",
    statusCode: 500,
  },
  [ErrorType.BAD_REQUEST]: {
    type: ErrorType.BAD_REQUEST,
    message: "The request was invalid or cannot be served.",
    statusCode: 400,
  },
  [ErrorType.SIGN_IN_REQUIRED]: {
    type: ErrorType.SIGN_IN_REQUIRED,
    message: "You must be signed in.",
    statusCode: 401,
  },
  [ErrorType.PROJECT_CREATION_FAILED]: {
    type: ErrorType.PROJECT_CREATION_FAILED,
    message: "Failed to create project. Please try again.",
    statusCode: 500,
  },
  [ErrorType.PROJECT_DELETION_FAILED]: {
    type: ErrorType.PROJECT_DELETION_FAILED,
    message: "Failed to delete project. Double check the project status.",
    statusCode: 500,
  },
  [ErrorType.PROJECT_NOT_FOUND]: {
    type: ErrorType.PROJECT_NOT_FOUND,
    message: "Project not found.",
    statusCode: 504,
  },
  [ErrorType.PROJECT_BAD_STATUS]: {
    type: ErrorType.PROJECT_BAD_STATUS,
    message: "Failed action. Double check the project status.",
    statusCode: 500,
  },
  [ErrorType.IMAGE_NOT_FOUND]: {
    type: ErrorType.IMAGE_NOT_FOUND,
    message: "Image not found.",
    statusCode: 504,
  },
  [ErrorType.IMAGE_CREATION_FAILED]: {
    type: ErrorType.IMAGE_CREATION_FAILED,
    message: "Failed to create image. Please try again.",
    statusCode: 500,
  },
  [ErrorType.INSERT_IMAGE_TO_PROJECT]: {
    type: ErrorType.INSERT_IMAGE_TO_PROJECT,
    message: "Failed to update project with image. Please try again.",
    statusCode: 500,
  },
};

export class CustomError extends Error {
  type: ErrorType;
  statusCode: number;

  constructor(details: ErrorDetails) {
    super(details.message);
    this.type = details.type;
    this.statusCode = details.statusCode;
    this.name = "CustomError";
  }
}

/**
 * Throw a custom error
 * @param type - The type of error to throw
 * @param customMessage - The custom message to throw
 * @example throwCustomError("NOT_FOUND") -> CustomError: The requested resource was not found.
 * @returns The custom error
 */
export function throwCustomError(
  type: keyof typeof ErrorType,
  customMessage?: string,
): never {
  const errorDetails = ERRORS[type];
  throw new CustomError({
    ...errorDetails,
    message: customMessage ?? errorDetails.message,
  });
}
