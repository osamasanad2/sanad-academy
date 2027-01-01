import type {
  ApiErrorResponse,
  CertificateOut,
  CourseProgressOut,
  CsrfResponse,
  ExamResultOut,
  ExamSubmissionIn,
  FinalExamResultOut,
  HealthResponse,
  EmailRequest,
  LoginRequest,
  MessageResponse,
  PublicCertificateOut,
  RegisterRequest,
  UserOut,
} from "@/lib/api-types";

const RAW_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "").trim();

export function getApiBaseUrl(): string {
  return RAW_BASE_URL.replace(/\/+$/, "");
}

/**
 * True only when a backend API origin is configured.
 * Static deployments (e.g. GitHub Pages) gracefully run in local-only mode.
 */
export function isApiConfigured(): boolean {
  return getApiBaseUrl().length > 0;
}

export function getGoogleAuthStartUrl(locale: string): string | null {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) {
    return null;
  }
  const safeLocale = locale === "ar" ? "ar" : "en";
  return `${baseUrl}/api/v1/auth/google/start?locale=${safeLocale}`;
}

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly fieldErrors?: Record<string, string[]>;

  constructor(status: number, payload: ApiErrorResponse) {
    super(payload.message);
    this.name = "ApiError";
    this.status = status;
    this.code = payload.code;
    this.fieldErrors = payload.field_errors ?? undefined;
  }
}

let cachedCsrfToken: string | null = null;

async function ensureCsrfToken(): Promise<string> {
  if (cachedCsrfToken) {
    return cachedCsrfToken;
  }
  const data = await requestJson<CsrfResponse>("/auth/csrf", {
    method: "GET",
    skipCsrf: true,
  });
  cachedCsrfToken = data.csrf_token;
  return cachedCsrfToken;
}

export function clearCachedCsrfToken(): void {
  cachedCsrfToken = null;
}

type RequestOptions = Omit<RequestInit, "headers"> & {
  headers?: Record<string, string>;
  skipCsrf?: boolean;
};

async function requestJson<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) {
    throw new ApiError(0, {
      code: "API_NOT_CONFIGURED",
      message: "Backend API base URL is not configured.",
    });
  }

  const method = (options.method ?? "GET").toUpperCase();
  const isMutating = !["GET", "HEAD", "OPTIONS"].includes(method);
  const headers: Record<string, string> = {
    Accept: "application/json",
    ...(options.headers ?? {}),
  };

  if (options.body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  if (isMutating && !options.skipCsrf) {
    headers["X-CSRFToken"] = await ensureCsrfToken();
  }

  const response = await fetch(`${baseUrl}/api/v1${path}`, {
    ...options,
    method,
    headers,
    // Session cookies are HttpOnly; browsers only attach them with include.
    credentials: "include",
  });

  if (response.status === 204) {
    return undefined as T;
  }

  let body: unknown = null;
  try {
    body = await response.json();
  } catch {
    body = null;
  }

  if (!response.ok) {
    const fallback: ApiErrorResponse = {
      code: "HTTP_ERROR",
      message: response.statusText || `Request failed (${response.status}).`,
    };
    const errorPayload =
      body && typeof body === "object" && "code" in body && "message" in body
        ? (body as ApiErrorResponse)
        : fallback;
    throw new ApiError(response.status, errorPayload);
  }

  return body as T;
}

export const apiClient = {
  health(): Promise<HealthResponse> {
    return requestJson<HealthResponse>("/health", { method: "GET" });
  },

  async getCsrf(): Promise<string> {
    cachedCsrfToken = null;
    return ensureCsrfToken();
  },

  // Registration deliberately returns a generic message and starts no
  // session, whether or not the email already has an account; the truth
  // is emailed to the mailbox owner. The learner then verifies + signs in.
  register(payload: RegisterRequest): Promise<MessageResponse> {
    return requestJson<MessageResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  async login(payload: LoginRequest): Promise<UserOut> {
    const user = await requestJson<UserOut>("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    clearCachedCsrfToken();
    return user;
  },

  verifyEmail(token: string): Promise<MessageResponse> {
    return requestJson<MessageResponse>("/auth/verify-email", {
      method: "POST",
      body: JSON.stringify({ token }),
    });
  },

  resendVerification(payload: EmailRequest): Promise<MessageResponse> {
    return requestJson<MessageResponse>("/auth/resend-verification", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  requestPasswordReset(payload: EmailRequest): Promise<MessageResponse> {
    return requestJson<MessageResponse>("/auth/password-reset", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  confirmPasswordReset(
    token: string,
    newPassword: string,
  ): Promise<MessageResponse> {
    return requestJson<MessageResponse>("/auth/password-reset/confirm", {
      method: "POST",
      body: JSON.stringify({ token, new_password: newPassword }),
    });
  },

  async deleteAccount(payload: {
    password?: string;
    confirm_email?: string;
  }): Promise<void> {
    await requestJson<void>("/auth/me", {
      method: "DELETE",
      body: JSON.stringify(payload),
    });
    clearCachedCsrfToken();
  },

  async logout(): Promise<void> {
    await requestJson<void>("/auth/logout", { method: "POST" });
    clearCachedCsrfToken();
  },

  me(): Promise<UserOut> {
    return requestJson<UserOut>("/auth/me", { method: "GET" });
  },

  listProgress(): Promise<CourseProgressOut[]> {
    return requestJson<CourseProgressOut[]>("/progress", { method: "GET" });
  },

  getCourseProgress(courseSlug: string): Promise<CourseProgressOut> {
    return requestJson<CourseProgressOut>(
      `/progress/${encodeURIComponent(courseSlug)}`,
      { method: "GET" },
    );
  },

  completeLesson(
    courseSlug: string,
    lessonSlug: string,
  ): Promise<CourseProgressOut> {
    return requestJson<CourseProgressOut>(
      `/progress/${encodeURIComponent(courseSlug)}/lessons/${encodeURIComponent(lessonSlug)}/complete`,
      { method: "POST" },
    );
  },

  submitModuleExam(
    courseSlug: string,
    moduleId: string,
    payload: ExamSubmissionIn,
  ): Promise<ExamResultOut> {
    return requestJson<ExamResultOut>(
      `/courses/${encodeURIComponent(courseSlug)}/modules/${encodeURIComponent(moduleId)}/exam/submit`,
      { method: "POST", body: JSON.stringify(payload) },
    );
  },

  submitFinalExam(
    courseSlug: string,
    payload: ExamSubmissionIn,
  ): Promise<FinalExamResultOut> {
    return requestJson<FinalExamResultOut>(
      `/courses/${encodeURIComponent(courseSlug)}/final-exam/submit`,
      { method: "POST", body: JSON.stringify(payload) },
    );
  },

  listCertificates(): Promise<CertificateOut[]> {
    return requestJson<CertificateOut[]>("/certificates", { method: "GET" });
  },

  verifyCertificate(code: string): Promise<PublicCertificateOut> {
    return requestJson<PublicCertificateOut>(
      `/certificates/${encodeURIComponent(code)}`,
      { method: "GET", skipCsrf: true },
    );
  },
};
