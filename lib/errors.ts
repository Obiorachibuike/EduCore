export class AppError extends Error {
  constructor(
    message: string,
    public statusCode: number = 500,
    public code: string = "INTERNAL_ERROR",
    public details?: Record<string, unknown>
  ) {
    super(message);
    this.name = "AppError";
  }
}

export function handleApiError(error: unknown) {
  if (error instanceof AppError) {
    return Response.json(
      {
        error: {
          code: error.code,
          message: error.message,
          statusCode: error.statusCode,
          ...(error.details && { details: error.details }),
        },
      },
      { status: error.statusCode }
    );
  }

  if (error instanceof Error) {
    console.error("Unexpected error:", error);
    return Response.json(
      {
        error: {
          code: "INTERNAL_ERROR",
          message: "An unexpected error occurred.",
          statusCode: 500,
        },
      },
      { status: 500 }
    );
  }

  return Response.json(
    {
      error: {
        code: "UNKNOWN_ERROR",
        message: "An unknown error occurred.",
        statusCode: 500,
      },
    },
    { status: 500 }
  );
}

export function generateErrorCode(): string {
  return `EDU-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
}
