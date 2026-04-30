# TypeScript — Cloud SDK Examples

AWS, Azure, and GCP starter examples using TypeScript SDKs.

## Examples

| File | Description |
|------|-------------|
| [aws_s3_example.ts](./aws_s3_example.ts) | AWS S3 operations using AWS SDK v3 for TypeScript |

## How to Run

```bash
npm install @aws-sdk/client-s3 @aws-sdk/s3-request-presigner
npx ts-node aws_s3_example.ts
```

> **Note**: These are demo examples showing SDK usage patterns.
> Set `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, and `AWS_REGION`
> as environment variables (or use an IAM role / AWS profile).
> Never hardcode credentials in source code.
