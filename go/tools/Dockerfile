# Dockerfile — Go Application
#
# Multi-stage build:
#   Stage 1 (builder): compile a fully static binary
#   Stage 2 (runtime): copy ONLY the binary into a minimal base image
#
# The final image contains no compiler, no libc, no shell — just the binary.
# This dramatically reduces attack surface and image size.

# ---- Stage 1: builder ----
FROM golang:1.22-alpine AS builder

# Install certificates (needed for HTTPS calls from the binary)
RUN apk add --no-cache ca-certificates

WORKDIR /app

# Copy dependency files first — maximises layer caching
COPY go.mod go.sum ./
RUN go mod download

# Copy source and build a statically linked binary
COPY . .
RUN CGO_ENABLED=0 GOOS=linux GOARCH=amd64 \
    go build \
      -ldflags="-w -s"          \  # strip debug info → smaller binary
      -trimpath                 \  # remove local file paths from binary
      -o /app/server            \
      ./cmd/server


# ---- Stage 2: minimal runtime ----
# Use scratch (empty image) for the smallest possible footprint,
# or distroless/static for slightly better debugging support.
FROM gcr.io/distroless/static-debian12 AS runtime

# Copy TLS certificates from builder
COPY --from=builder /etc/ssl/certs/ca-certificates.crt /etc/ssl/certs/

# Copy compiled binary
COPY --from=builder /app/server /server

# Run as non-root (distroless provides uid 65532 "nonroot")
USER 65532:65532

# Expose application port
EXPOSE 8080

# No shell available in distroless — exec directly
ENTRYPOINT ["/server"]
