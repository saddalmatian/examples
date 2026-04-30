# Rust — Cloud SDK Examples

AWS, Azure, and GCP starter examples using Rust SDKs.

## Examples

| File | Description |
|------|-------------|
| [aws_s3_example.rs](./aws_s3_example.rs) | AWS S3 operations using the AWS SDK for Rust |

## How to Run

Add the following to your `Cargo.toml`:

```toml
[dependencies]
aws-config  = "1"
aws-sdk-s3  = "1"
tokio       = { version = "1", features = ["full"] }
```

Then:
```bash
cargo run
```

> **Note**: These are demo examples showing SDK usage patterns.
> Set `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, and `AWS_REGION`
> as environment variables (or use an IAM role / AWS profile).
> Never hardcode credentials in source code.
