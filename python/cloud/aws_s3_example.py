"""
aws_s3_example.py — AWS S3 Demo using boto3

Demonstrates: creating a bucket, uploading an object, listing objects,
downloading an object, and deleting an object.

IMPORTANT: This is a demo showing SDK usage patterns.
Credentials are read from environment variables or ~/.aws/credentials.
Never hardcode AWS credentials in source code.

Dependencies:
    pip install boto3

Environment variables (optional — falls back to AWS profile/role):
    AWS_ACCESS_KEY_ID
    AWS_SECRET_ACCESS_KEY
    AWS_DEFAULT_REGION  (default: us-east-1)
"""

import os
import boto3
from botocore.exceptions import ClientError

# --- Configuration ---
REGION      = os.getenv("AWS_DEFAULT_REGION", "us-east-1")
BUCKET_NAME = os.getenv("S3_BUCKET_NAME", "my-demo-bucket-12345")
OBJECT_KEY  = "demo/hello.txt"
OBJECT_BODY = b"Hello from the language-examples repo!"


def get_s3_client():
    """Create an S3 client. Credentials come from env vars or AWS config."""
    return boto3.client("s3", region_name=REGION)


def create_bucket(s3, bucket: str) -> None:
    """Create an S3 bucket (skips if it already exists)."""
    try:
        if REGION == "us-east-1":
            s3.create_bucket(Bucket=bucket)
        else:
            s3.create_bucket(
                Bucket=bucket,
                CreateBucketConfiguration={"LocationConstraint": REGION},
            )
        print(f"Bucket created: s3://{bucket}")
    except ClientError as e:
        if e.response["Error"]["Code"] in ("BucketAlreadyOwnedByYou", "BucketAlreadyExists"):
            print(f"Bucket already exists: s3://{bucket}")
        else:
            raise


def upload_object(s3, bucket: str, key: str, body: bytes) -> None:
    """Upload bytes as an S3 object."""
    s3.put_object(Bucket=bucket, Key=key, Body=body)
    print(f"Uploaded: s3://{bucket}/{key}")


def list_objects(s3, bucket: str) -> None:
    """List all objects in a bucket (handles pagination via paginator)."""
    paginator = s3.get_paginator("list_objects_v2")
    print(f"\nObjects in s3://{bucket}:")
    for page in paginator.paginate(Bucket=bucket):
        for obj in page.get("Contents", []):
            print(f"  {obj['Key']}  ({obj['Size']} bytes, last modified {obj['LastModified']})")


def download_object(s3, bucket: str, key: str) -> bytes:
    """Download an S3 object and return its contents as bytes."""
    response = s3.get_object(Bucket=bucket, Key=key)
    data = response["Body"].read()
    print(f"\nDownloaded s3://{bucket}/{key}: {data.decode()!r}")
    return data


def delete_object(s3, bucket: str, key: str) -> None:
    """Delete a single S3 object."""
    s3.delete_object(Bucket=bucket, Key=key)
    print(f"Deleted: s3://{bucket}/{key}")


def generate_presigned_url(s3, bucket: str, key: str, expiry: int = 3600) -> str:
    """Generate a pre-signed URL to share an object without making it public."""
    url = s3.generate_presigned_url(
        "get_object",
        Params={"Bucket": bucket, "Key": key},
        ExpiresIn=expiry,
    )
    print(f"\nPre-signed URL (expires in {expiry}s):\n  {url[:80]}...")
    return url


if __name__ == "__main__":
    s3 = get_s3_client()

    try:
        create_bucket(s3, BUCKET_NAME)
        upload_object(s3, BUCKET_NAME, OBJECT_KEY, OBJECT_BODY)
        list_objects(s3, BUCKET_NAME)
        download_object(s3, BUCKET_NAME, OBJECT_KEY)
        generate_presigned_url(s3, BUCKET_NAME, OBJECT_KEY)
        delete_object(s3, BUCKET_NAME, OBJECT_KEY)
    except ClientError as e:
        print(f"AWS error: {e.response['Error']['Code']} — {e.response['Error']['Message']}")
        print("Tip: ensure your AWS credentials and region are configured correctly.")
