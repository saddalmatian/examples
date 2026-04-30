# Go — Tools

Docker, Kubernetes, and Terraform examples for Go applications.

## Examples

| File | Description |
|------|-------------|
| [Dockerfile](./Dockerfile) | Multi-stage Dockerfile that produces a minimal static Go binary image |

## How to Run

```bash
# Build the image
docker build -t go-app .

# Run the container
docker run --rm -p 8080:8080 go-app
```

Requires Docker 20.10+.
