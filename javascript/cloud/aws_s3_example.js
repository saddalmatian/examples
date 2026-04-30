/**
 * aws_s3_example.js — AWS S3 Demo using AWS SDK for JavaScript v3
 *
 * Demonstrates: creating a bucket, uploading, listing, downloading,
 * generating a pre-signed URL, and deleting an object.
 *
 * IMPORTANT: This is a demo showing SDK usage patterns.
 * Credentials are read from environment variables or ~/.aws/credentials.
 * Never hardcode AWS credentials in source code.
 *
 * Dependencies:
 *   npm install @aws-sdk/client-s3 @aws-sdk/s3-request-presigner
 *
 * Environment variables (optional — falls back to AWS config/profile):
 *   AWS_ACCESS_KEY_ID
 *   AWS_SECRET_ACCESS_KEY
 *   AWS_REGION          (default: us-east-1)
 *   S3_BUCKET_NAME      (default: my-demo-bucket-12345)
 */

"use strict";

const {
  S3Client,
  CreateBucketCommand,
  PutObjectCommand,
  ListObjectsV2Command,
  GetObjectCommand,
  DeleteObjectCommand,
} = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");

// --- Configuration ---
const REGION      = process.env.AWS_REGION      ?? "us-east-1";
const BUCKET_NAME = process.env.S3_BUCKET_NAME  ?? "my-demo-bucket-12345";
const OBJECT_KEY  = "demo/hello.txt";
const OBJECT_BODY = "Hello from the language-examples repo!";

// Create the S3 client — credentials from env vars or AWS config
const s3 = new S3Client({ region: REGION });


async function createBucket(bucket) {
  try {
    const input = { Bucket: bucket };
    if (REGION !== "us-east-1") {
      // us-east-1 is the default and must NOT include LocationConstraint
      input.CreateBucketConfiguration = { LocationConstraint: REGION };
    }
    await s3.send(new CreateBucketCommand(input));
    console.log(`Bucket created: s3://${bucket}`);
  } catch (err) {
    if (["BucketAlreadyOwnedByYou", "BucketAlreadyExists"].includes(err.name)) {
      console.log(`Bucket already exists: s3://${bucket}`);
    } else {
      throw err;
    }
  }
}


async function uploadObject(bucket, key, body) {
  await s3.send(new PutObjectCommand({ Bucket: bucket, Key: key, Body: body }));
  console.log(`Uploaded: s3://${bucket}/${key}`);
}


async function listObjects(bucket) {
  console.log(`\nObjects in s3://${bucket}:`);
  let continuationToken;

  // Paginate through results manually (or use paginateListObjectsV2 helper)
  do {
    const response = await s3.send(
      new ListObjectsV2Command({ Bucket: bucket, ContinuationToken: continuationToken })
    );
    for (const obj of response.Contents ?? []) {
      console.log(`  ${obj.Key}  (${obj.Size} bytes)`);
    }
    continuationToken = response.NextContinuationToken;
  } while (continuationToken);
}


async function downloadObject(bucket, key) {
  const response = await s3.send(new GetObjectCommand({ Bucket: bucket, Key: key }));
  // Body is a ReadableStream in Node 18+ — collect it as a string
  const chunks = [];
  for await (const chunk of response.Body) chunks.push(chunk);
  const content = Buffer.concat(chunks).toString("utf8");
  console.log(`\nDownloaded s3://${bucket}/${key}: ${JSON.stringify(content)}`);
  return content;
}


async function generatePresignedUrl(bucket, key, expiresIn = 3600) {
  const command = new GetObjectCommand({ Bucket: bucket, Key: key });
  const url = await getSignedUrl(s3, command, { expiresIn });
  console.log(`\nPre-signed URL (expires in ${expiresIn}s):\n  ${url.slice(0, 80)}...`);
  return url;
}


async function deleteObject(bucket, key) {
  await s3.send(new DeleteObjectCommand({ Bucket: bucket, Key: key }));
  console.log(`Deleted: s3://${bucket}/${key}`);
}


// --- Main ---
(async () => {
  try {
    await createBucket(BUCKET_NAME);
    await uploadObject(BUCKET_NAME, OBJECT_KEY, OBJECT_BODY);
    await listObjects(BUCKET_NAME);
    await downloadObject(BUCKET_NAME, OBJECT_KEY);
    await generatePresignedUrl(BUCKET_NAME, OBJECT_KEY);
    await deleteObject(BUCKET_NAME, OBJECT_KEY);
  } catch (err) {
    console.error("AWS error:", err.name, "-", err.message);
    console.error("Tip: ensure AWS credentials and region are configured correctly.");
    process.exit(1);
  }
})();
