# TypeScript — Tools

Docker, Kubernetes, and Terraform examples for TypeScript/Node.js applications.

## Examples

| File | Description |
|------|-------------|
| [Dockerfile](./Dockerfile) | Multi-stage Dockerfile that compiles TypeScript before creating a minimal runtime image |

## How to Run

```bash
# Build the image
docker build -t ts-app .

# Run the container
docker run --rm -p 3000:3000 ts-app
```

Requires Docker 20.10+.
