//! aws_s3_example.rs — AWS S3 Demo using the AWS SDK for Rust
//!
//! Demonstrates: create bucket, upload object, list objects,
//! download object, generate pre-signed URL, and delete object.
//!
//! IMPORTANT: This is a demo showing SDK usage patterns.
//! Credentials are loaded from environment variables or ~/.aws/credentials.
//! Never hardcode AWS credentials in source code.
//!
//! Dependencies (Cargo.toml):
//! ```toml
//! [dependencies]
//! aws-config = "1"
//! aws-sdk-s3 = "1"
//! tokio      = { version = "1", features = ["full"] }
//! ```
//!
//! Environment variables (optional — falls back to AWS config/profile):
//!   AWS_ACCESS_KEY_ID
//!   AWS_SECRET_ACCESS_KEY
//!   AWS_REGION        (default: us-east-1)
//!   S3_BUCKET_NAME    (default: my-demo-bucket-12345)

use aws_config::BehaviorVersion;
use aws_sdk_s3::{
    config::Region,
    error::SdkError,
    operation::create_bucket::CreateBucketError,
    presigning::PresigningConfig,
    types::{BucketLocationConstraint, CreateBucketConfiguration},
    Client,
};
use std::env;
use std::time::Duration;

const DEFAULT_REGION: &str = "us-east-1";
const DEFAULT_BUCKET: &str = "my-demo-bucket-12345";
const OBJECT_KEY:     &str = "demo/hello.txt";
const OBJECT_BODY:    &str = "Hello from the language-examples repo!";

fn get_env(key: &str, default: &str) -> String {
    env::var(key).unwrap_or_else(|_| default.to_string())
}

async fn create_bucket(client: &Client, bucket: &str, region: &str) -> anyhow::Result<()> {
    let mut req = client.create_bucket().bucket(bucket);

    if region != "us-east-1" {
        // us-east-1 must NOT include CreateBucketConfiguration
        let constraint = BucketLocationConstraint::from(region);
        let config = CreateBucketConfiguration::builder()
            .location_constraint(constraint)
            .build();
        req = req.create_bucket_configuration(config);
    }

    match req.send().await {
        Ok(_) => println!("Bucket created: s3://{bucket}"),
        Err(SdkError::ServiceError(e))
            if matches!(
                e.err(),
                CreateBucketError::BucketAlreadyOwnedByYou(_)
                    | CreateBucketError::BucketAlreadyExists(_)
            ) =>
        {
            println!("Bucket already exists: s3://{bucket}");
        }
        Err(e) => return Err(e.into()),
    }
    Ok(())
}

async fn upload_object(client: &Client, bucket: &str, key: &str, body: &str) -> anyhow::Result<()> {
    client
        .put_object()
        .bucket(bucket)
        .key(key)
        .body(body.as_bytes().to_vec().into())
        .content_type("text/plain")
        .send()
        .await?;
    println!("Uploaded: s3://{bucket}/{key}");
    Ok(())
}

async fn list_objects(client: &Client, bucket: &str) -> anyhow::Result<()> {
    println!("\nObjects in s3://{bucket}:");
    let mut continuation_token: Option<String> = None;

    loop {
        let mut req = client.list_objects_v2().bucket(bucket);
        if let Some(token) = continuation_token.take() {
            req = req.continuation_token(token);
        }
        let resp = req.send().await?;

        for obj in resp.contents() {
            let key  = obj.key().unwrap_or("(no key)");
            let size = obj.size().unwrap_or(0);
            println!("  {key}  ({size} bytes)");
        }

        match resp.next_continuation_token() {
            Some(token) => continuation_token = Some(token.to_string()),
            None        => break,
        }
    }
    Ok(())
}

async fn download_object(client: &Client, bucket: &str, key: &str) -> anyhow::Result<String> {
    let resp = client.get_object().bucket(bucket).key(key).send().await?;
    let bytes = resp.body.collect().await?.into_bytes();
    let content = String::from_utf8(bytes.to_vec())?;
    println!("\nDownloaded s3://{bucket}/{key}: {:?}", content);
    Ok(content)
}

async fn presign_get_object(
    client: &Client,
    bucket: &str,
    key: &str,
    expires_in: Duration,
) -> anyhow::Result<String> {
    let config = PresigningConfig::expires_in(expires_in)?;
    let presigned = client
        .get_object()
        .bucket(bucket)
        .key(key)
        .presigned(config)
        .await?;
    let url = presigned.uri().to_string();
    let preview = &url[..url.len().min(80)];
    println!("\nPre-signed URL (expires in {}s):\n  {preview}...", expires_in.as_secs());
    Ok(url)
}

async fn delete_object(client: &Client, bucket: &str, key: &str) -> anyhow::Result<()> {
    client.delete_object().bucket(bucket).key(key).send().await?;
    println!("Deleted: s3://{bucket}/{key}");
    Ok(())
}

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    let region_str = get_env("AWS_REGION", DEFAULT_REGION);
    let bucket     = get_env("S3_BUCKET_NAME", DEFAULT_BUCKET);

    // Load credentials from environment, ~/.aws/credentials, or instance role
    let sdk_config = aws_config::defaults(BehaviorVersion::latest())
        .region(Region::new(region_str.clone()))
        .load()
        .await;

    let client = Client::new(&sdk_config);

    create_bucket(&client, &bucket, &region_str).await?;
    upload_object(&client, &bucket, OBJECT_KEY, OBJECT_BODY).await?;
    list_objects(&client, &bucket).await?;
    download_object(&client, &bucket, OBJECT_KEY).await?;
    presign_get_object(&client, &bucket, OBJECT_KEY, Duration::from_secs(3600)).await?;
    delete_object(&client, &bucket, OBJECT_KEY).await?;

    Ok(())
}
