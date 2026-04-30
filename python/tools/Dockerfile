# Dockerfile — Python Application
#
# Uses a multi-stage build to keep the final image small:
#   Stage 1 (builder): install dependencies into a virtual environment
#   Stage 2 (runtime): copy only the venv and app code — no build tools

# ---- Stage 1: builder ----
FROM python:3.12-slim AS builder

# Set working directory
WORKDIR /app

# Install dependencies into a virtual environment so they're easy to copy
COPY requirements.txt .
RUN python -m venv /opt/venv && \
    /opt/venv/bin/pip install --no-cache-dir --upgrade pip && \
    /opt/venv/bin/pip install --no-cache-dir -r requirements.txt


# ---- Stage 2: runtime ----
FROM python:3.12-slim AS runtime

# Create a non-root user for security best practices
RUN useradd --create-home appuser
WORKDIR /home/appuser/app

# Copy the pre-built virtual environment from the builder stage
COPY --from=builder /opt/venv /opt/venv

# Copy application source code
COPY --chown=appuser:appuser . .

# Add the venv to PATH so Python resolves installed packages
ENV PATH="/opt/venv/bin:$PATH"

# Switch to non-root user
USER appuser

# Expose the application port (adjust as needed)
EXPOSE 8000

# Run the application — replace with your actual entry point
CMD ["python", "main.py"]
