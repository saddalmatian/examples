# Python — Cloud SDK Examples

AWS, Azure, and GCP starter examples using Python SDKs.

## Examples

| File | Description |
|------|-------------|
| [aws_s3_example.py](./aws_s3_example.py) | AWS S3 operations using boto3 (list, upload, download, delete) |

## How to Run

```bash
pip install boto3
python aws_s3_example.py
```

> **Note**: These are demo examples showing SDK usage patterns.
> Set `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, and `AWS_DEFAULT_REGION`
> as environment variables (or use an IAM role / AWS profile) before running
> against a real AWS account. Never hardcode credentials in source code.
