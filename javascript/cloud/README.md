# JavaScript — Cloud SDK Examples

AWS, Azure, and GCP starter examples using JavaScript SDKs.

## Examples

| File | Description |
|------|-------------|
| [aws_s3_example.js](./aws_s3_example.js) | AWS S3 operations using AWS SDK for JavaScript v3 |

## How to Run

```bash
npm install @aws-sdk/client-s3 @aws-sdk/s3-request-presigner
node aws_s3_example.js
```

> **Note**: These are demo examples showing SDK usage patterns.
> Set `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, and `AWS_REGION`
> as environment variables (or use an IAM role / AWS profile).
> Never hardcode credentials in source code.
