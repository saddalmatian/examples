# Dockerfile — Rust Application
#
# Multi-stage build:
#   Stage 1 (chef):    cache dependency compilation using cargo-chef
#   Stage 2 (builder): compile the application
#   Stage 3 (runtime): copy only the binary into a minimal image
#
# cargo-chef separates dependency compilation from application compilation,
# so Docker can cache the expensive dep compilation step across builds.

# ---- Stage 1: cache dependencies with cargo-chef ----
FROM lukemathwalker/cargo-chef:latest-rust-1 AS chef
WORKDIR /app

FROM chef AS planner
# Generate a recipe.json file that describes the dependency tree
COPY . .
RUN cargo chef prepare --recipe-path recipe.json


# ---- Stage 2: build the application ----
FROM chef AS builder

# Restore cached dependencies — this layer is only invalidated when
# Cargo.toml / Cargo.lock change
COPY --from=planner /app/recipe.json recipe.json
RUN cargo chef cook --release --recipe-path recipe.json

# Copy full source and build the application binary
COPY . .
RUN cargo build --release --bin app


# ---- Stage 3: minimal runtime image ----
# distroless/cc provides glibc and libstdc++ but no shell or package manager
FROM gcr.io/distroless/cc-debian12 AS runtime

# Copy the compiled binary from the builder stage
COPY --from=builder /app/target/release/app /usr/local/bin/app

# Run as non-root (distroless uid 65532 = "nonroot")
USER 65532:65532

# Expose application port
EXPOSE 8080

ENTRYPOINT ["/usr/local/bin/app"]
