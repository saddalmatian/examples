// aws_s3_example.go — AWS S3 Demo using AWS SDK for Go v2
//
// Demonstrates: creating a bucket, uploading an object, listing objects,
// downloading an object, generating a pre-signed URL, and deleting an object.
//
// IMPORTANT: This is a demo showing SDK usage patterns.
// Credentials are loaded from environment variables or ~/.aws/credentials.
// Never hardcode AWS credentials in source code.
//
// Dependencies (add to go.mod):
//   go get github.com/aws/aws-sdk-go-v2/config
//   go get github.com/aws/aws-sdk-go-v2/service/s3
//   go get github.com/aws/aws-sdk-go-v2/service/s3/presignedurl (via s3)
//
// Environment variables (optional — falls back to AWS config/profile):
//   AWS_ACCESS_KEY_ID
//   AWS_SECRET_ACCESS_KEY
//   AWS_REGION        (default: us-east-1)
//   S3_BUCKET_NAME    (default: my-demo-bucket-12345)
package main

import (
"bytes"
"context"
"errors"
"fmt"
"io"
"os"
"strings"
"time"

"github.com/aws/aws-sdk-go-v2/aws"
"github.com/aws/aws-sdk-go-v2/config"
"github.com/aws/aws-sdk-go-v2/service/s3"
"github.com/aws/aws-sdk-go-v2/service/s3/types"
"github.com/aws/smithy-go"
)

const (
defaultRegion = "us-east-1"
defaultBucket = "my-demo-bucket-12345"
objectKey     = "demo/hello.txt"
objectBody    = "Hello from the language-examples repo!"
)

func getEnv(key, fallback string) string {
if v := os.Getenv(key); v != "" {
return v
}
return fallback
}

// createBucket creates an S3 bucket, ignoring "already exists" errors.
func createBucket(ctx context.Context, client *s3.Client, bucket, region string) error {
input := &s3.CreateBucketInput{Bucket: aws.String(bucket)}
if region != "us-east-1" {
// us-east-1 must NOT include LocationConstraint
input.CreateBucketConfiguration = &types.CreateBucketConfiguration{
LocationConstraint: types.BucketLocationConstraint(region),
}
}
_, err := client.CreateBucket(ctx, input)
if err != nil {
var apiErr smithy.APIError
if errors.As(err, &apiErr) {
if apiErr.ErrorCode() == "BucketAlreadyOwnedByYou" ||
apiErr.ErrorCode() == "BucketAlreadyExists" {
fmt.Printf("Bucket already exists: s3://%s\n", bucket)
return nil
}
}
return fmt.Errorf("createBucket: %w", err)
}
fmt.Printf("Bucket created: s3://%s\n", bucket)
return nil
}

// uploadObject uploads a string as an S3 object.
func uploadObject(ctx context.Context, client *s3.Client, bucket, key, body string) error {
_, err := client.PutObject(ctx, &s3.PutObjectInput{
Bucket:      aws.String(bucket),
Key:         aws.String(key),
Body:        strings.NewReader(body),
ContentType: aws.String("text/plain"),
})
if err != nil {
return fmt.Errorf("uploadObject: %w", err)
}
fmt.Printf("Uploaded: s3://%s/%s\n", bucket, key)
return nil
}

// listObjects prints all objects in a bucket using a paginator.
func listObjects(ctx context.Context, client *s3.Client, bucket string) error {
fmt.Printf("\nObjects in s3://%s:\n", bucket)
paginator := s3.NewListObjectsV2Paginator(client, &s3.ListObjectsV2Input{
Bucket: aws.String(bucket),
})
for paginator.HasMorePages() {
page, err := paginator.NextPage(ctx)
if err != nil {
return fmt.Errorf("listObjects: %w", err)
}
for _, obj := range page.Contents {
fmt.Printf("  %s  (%d bytes)\n", aws.ToString(obj.Key), obj.Size)
}
}
return nil
}

// downloadObject fetches an S3 object and returns its content.
func downloadObject(ctx context.Context, client *s3.Client, bucket, key string) (string, error) {
resp, err := client.GetObject(ctx, &s3.GetObjectInput{
Bucket: aws.String(bucket),
Key:    aws.String(key),
})
if err != nil {
return "", fmt.Errorf("downloadObject: %w", err)
}
defer resp.Body.Close()

var buf bytes.Buffer
if _, err = io.Copy(&buf, resp.Body); err != nil {
return "", fmt.Errorf("downloadObject (read body): %w", err)
}
content := buf.String()
fmt.Printf("\nDownloaded s3://%s/%s: %q\n", bucket, key, content)
return content, nil
}

// presignGetObject generates a pre-signed URL valid for `expiry`.
func presignGetObject(ctx context.Context, client *s3.Client, bucket, key string, expiry time.Duration) (string, error) {
presigner := s3.NewPresignClient(client)
req, err := presigner.PresignGetObject(ctx, &s3.GetObjectInput{
Bucket: aws.String(bucket),
Key:    aws.String(key),
}, s3.WithPresignExpires(expiry))
if err != nil {
return "", fmt.Errorf("presignGetObject: %w", err)
}
url := req.URL
fmt.Printf("\nPre-signed URL (expires in %s):\n  %s...\n", expiry, url[:min(80, len(url))])
return url, nil
}

// deleteObject removes a single S3 object.
func deleteObject(ctx context.Context, client *s3.Client, bucket, key string) error {
_, err := client.DeleteObject(ctx, &s3.DeleteObjectInput{
Bucket: aws.String(bucket),
Key:    aws.String(key),
})
if err != nil {
return fmt.Errorf("deleteObject: %w", err)
}
fmt.Printf("Deleted: s3://%s/%s\n", bucket, key)
return nil
}

func min(a, b int) int {
if a < b {
return a
}
return b
}

func main() {
ctx := context.Background()
region := getEnv("AWS_REGION", defaultRegion)
bucket := getEnv("S3_BUCKET_NAME", defaultBucket)

// Load AWS config — reads credentials from env vars, ~/.aws/credentials,
// EC2 instance metadata, ECS task role, etc. (in that order).
cfg, err := config.LoadDefaultConfig(ctx, config.WithRegion(region))
if err != nil {
fmt.Fprintf(os.Stderr, "load config: %v\n", err)
os.Exit(1)
}

client := s3.NewFromConfig(cfg)

steps := []func() error{
func() error { return createBucket(ctx, client, bucket, region) },
func() error { return uploadObject(ctx, client, bucket, objectKey, objectBody) },
func() error { return listObjects(ctx, client, bucket) },
func() error { _, e := downloadObject(ctx, client, bucket, objectKey); return e },
func() error { _, e := presignGetObject(ctx, client, bucket, objectKey, time.Hour); return e },
func() error { return deleteObject(ctx, client, bucket, objectKey) },
}

for _, step := range steps {
if err := step(); err != nil {
fmt.Fprintf(os.Stderr, "error: %v\n", err)
fmt.Fprintln(os.Stderr, "Tip: ensure AWS credentials and region are configured correctly.")
os.Exit(1)
}
}
}
