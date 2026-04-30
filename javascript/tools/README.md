# JavaScript — Tools

Docker, Kubernetes, and Terraform examples for JavaScript/Node.js applications.

## Examples

| File | Description |
|------|-------------|
| [Dockerfile](./Dockerfile) | Multi-stage Dockerfile for a production Node.js application |

## How to Run

```bash
# Build the image
docker build -t node-app .

# Run the container
docker run --rm -p 3000:3000 node-app
```

Requires Docker 20.10+.
