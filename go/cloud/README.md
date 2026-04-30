# Go — Cloud SDK Examples

AWS, Azure, and GCP starter examples using Go SDKs.

## Examples

| File | Description |
|------|-------------|
| [aws_s3_example.go](./aws_s3_example.go) | AWS S3 operations using the AWS SDK for Go v2 |

## How to Run

```bash
go mod init s3demo
go get github.com/aws/aws-sdk-go-v2/...
go run aws_s3_example.go
```

> **Note**: These are demo examples showing SDK usage patterns.
> Set `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, and `AWS_REGION`
> as environment variables (or use an IAM role / AWS profile).
> Never hardcode credentials in source code.
