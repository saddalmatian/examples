# Rust — Tools

Docker, Kubernetes, and Terraform examples for Rust applications.

## Examples

| File | Description |
|------|-------------|
| [Dockerfile](./Dockerfile) | Multi-stage Dockerfile that produces a minimal static Rust binary image |

## How to Run

```bash
# Build the image
docker build -t rust-app .

# Run the container
docker run --rm -p 8080:8080 rust-app
```

Requires Docker 20.10+.
