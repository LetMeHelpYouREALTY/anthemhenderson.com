/**
 * Claude API Rate Limiting — token-bucket style limiter used by tests + middleware.
 */

import { NextRequest, NextResponse } from "next/server";

type CheckOptions = {
  endpoint?: string;
  limit?: number;
  window?: number;
  trackCost?: boolean;
  modelCost?: number;
};

type CheckResult = {
  allowed: boolean;
  remaining: number;
  limit: number;
  reset: number;
  tokensConsumed: number;
  retryAfter?: number;
  costTracking?: { estimatedCost: number };
};

type Bucket = {
  tokens: number;
  limit: number;
  windowMs: number;
  resetAt: number;
  consumed: number;
};

const DEFAULT_LIMIT = 10;
const DEFAULT_WINDOW_MS = 60_000;

class ClaudeRateLimiter {
  private buckets = new Map<string, Bucket>();

  reset() {
    this.buckets.clear();
  }

  private key(clientId: string, endpoint = "default") {
    return `${clientId}::${endpoint}`;
  }

  private getBucket(clientId: string, options: CheckOptions = {}): Bucket {
    const endpoint = options.endpoint || "default";
    const limit = options.limit ?? DEFAULT_LIMIT;
    const windowMs = (options.window ?? 60) * 1000;
    const key = this.key(clientId, endpoint);
    const now = Date.now();
    const existing = this.buckets.get(key);

    if (!existing || now >= existing.resetAt) {
      const bucket: Bucket = {
        tokens: limit,
        limit,
        windowMs,
        resetAt: now + windowMs,
        consumed: 0,
      };
      this.buckets.set(key, bucket);
      return bucket;
    }

    // Allow per-check limit override for endpoint-specific ceilings
    if (options.limit != null && existing.limit !== options.limit) {
      existing.limit = options.limit;
      existing.tokens = Math.min(existing.tokens, options.limit);
    }

    return existing;
  }

  async check(
    clientId: string,
    options: CheckOptions = {},
  ): Promise<CheckResult> {
    if (clientId == null || clientId === "") {
      throw new Error("clientId is required");
    }

    const bucket = this.getBucket(clientId, options);
    const now = Date.now();

    if (now >= bucket.resetAt) {
      bucket.tokens = bucket.limit;
      bucket.resetAt = now + bucket.windowMs;
      bucket.consumed = 0;
    }

    if (bucket.tokens <= 0) {
      const retryAfter = Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));
      return {
        allowed: false,
        remaining: 0,
        limit: bucket.limit,
        reset: bucket.resetAt,
        tokensConsumed: bucket.consumed,
        retryAfter,
      };
    }

    bucket.tokens -= 1;
    bucket.consumed += 1;

    const result: CheckResult = {
      allowed: true,
      remaining: bucket.tokens,
      limit: bucket.limit,
      reset: bucket.resetAt,
      tokensConsumed: bucket.consumed,
    };

    if (options.trackCost) {
      result.costTracking = {
        estimatedCost: options.modelCost ?? 0,
      };
    }

    return result;
  }

  async refund(clientId: string, amount = 1, endpoint = "default") {
    const key = this.key(clientId, endpoint);
    const bucket = this.buckets.get(key);
    if (!bucket) return;
    bucket.tokens = Math.min(bucket.limit, bucket.tokens + amount);
    bucket.consumed = Math.max(0, bucket.consumed - amount);
  }
}

export const claudeRateLimiter = new ClaudeRateLimiter();

interface RateLimitConfig {
  requestsPerMinute: number;
  tokensPerMinute: number;
  enabled: boolean;
}

/**
 * Next.js middleware helper for Claude API routes.
 */
export async function claudeRateLimit(
  request: NextRequest,
  config: Partial<RateLimitConfig> = {},
): Promise<NextResponse | null> {
  const fullConfig: RateLimitConfig = {
    requestsPerMinute: 50,
    tokensPerMinute: 100000,
    enabled: true,
    ...config,
  };

  if (!fullConfig.enabled) return null;

  const clientId =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  const result = await claudeRateLimiter.check(clientId, {
    limit: fullConfig.requestsPerMinute,
    window: 60,
  });

  if (!result.allowed) {
    return NextResponse.json(
      {
        error: "Rate limit exceeded",
        retryAfter: result.retryAfter,
        message: `Too many requests. Please wait ${result.retryAfter} seconds.`,
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(result.retryAfter ?? 60),
          "X-RateLimit-Limit": String(result.limit),
          "X-RateLimit-Remaining": "0",
          "X-RateLimit-Reset": String(result.reset),
        },
      },
    );
  }

  return null;
}
