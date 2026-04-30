/**
 * aws_s3_example.ts — AWS S3 Demo using AWS SDK v3 for TypeScript
 *
 * Demonstrates: typed S3 operations — create bucket, upload, list,
 * download, generate pre-signed URL, and delete object.
 *
 * IMPORTANT: This is a demo showing SDK usage patterns.
 * Credentials come from environment variables or ~/.aws/credentials.
 * Never hardcode AWS credentials in source code.
 *
 * Dependencies:
 *   npm install @aws-sdk/client-s3 @aws-sdk/s3-request-presigner
 *   npm install -D typescript ts-node @types/node
 *
 * Environment variables (optional — falls back to AWS config/profile):
 *   AWS_ACCESS_KEY_ID
 *   AWS_SECRET_ACCESS_KEY
 *   AWS_REGION          (default: us-east-1)
 *   S3_BUCKET_NAME      (default: my-demo-bucket-12345)
 */

import {
  S3Client,
  CreateBucketCommand,
  PutObjectCommand,
  ListObjectsV2Command,
  GetObjectCommand,
  DeleteObjectCommand,
  S3ServiceException,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { Readable } from "stream";

// --- Configuration ---
const REGION:      string = process.env.AWS_REGION      ?? "us-east-1";
const BUCKET_NAME: string = process.env.S3_BUCKET_NAME  ?? "my-demo-bucket-12345";
const OBJECT_KEY:  string = "demo/hello.txt";
const OBJECT_BODY: string = "Hello from the language-examples repo!";

// Create the typed S3 client
const s3 = new S3Client({ region: REGION });


async function createBucket(bucket: string): Promise<void> {
  try {
    const input: ConstructorParameters<typeof CreateBucketCommand>[0] = { Bucket: bucket };
    if (REGION !== "us-east-1") {
      input.CreateBucketConfiguration = { LocationConstraint: REGION as any };
    }
    await s3.send(new CreateBucketCommand(input));
    console.log(`Bucket created: s3://${bucket}`);
  } catch (err) {
    const e = err as S3ServiceException;
    if (["BucketAlreadyOwnedByYou", "BucketAlreadyExists"].includes(e.name)) {
      console.log(`Bucket already exists: s3://${bucket}`);
    } else {
      throw err;
    }
  }
}


async function uploadObject(bucket: string, key: string, body: string): Promise<void> {
  await s3.send(new PutObjectCommand({
    Bucket:      bucket,
    Key:         key,
    Body:        body,
    ContentType: "text/plain",
  }));
  console.log(`Uploaded: s3://${bucket}/${key}`);
}


async function listObjects(bucket: string): Promise<void> {
  console.log(`\nObjects in s3://${bucket}:`);
  let continuationToken: string | undefined;

  do {
    const response = await s3.send(new ListObjectsV2Command({
      Bucket:            bucket,
      ContinuationToken: continuationToken,
    }));

    for (const obj of response.Contents ?? []) {
      console.log(`  ${obj.Key}  (${obj.Size} bytes)`);
    }
    continuationToken = response.NextContinuationToken;
  } while (continuationToken);
}


async function downloadObject(bucket: string, key: string): Promise<string> {
  const response = await s3.send(new GetObjectCommand({ Bucket: bucket, Key: key }));

  // Body is a ReadableStream — collect chunks into a string
  const body = response.Body as Readable;
  const chunks: Buffer[] = [];
  for await (const chunk of body) chunks.push(Buffer.from(chunk));
  const content = Buffer.concat(chunks).toString("utf8");
  console.log(`\nDownloaded s3://${bucket}/${key}: ${JSON.stringify(content)}`);
  return content;
}


async function generatePresignedUrl(
  bucket: string,
  key: string,
  expiresIn: number = 3600
): Promise<string> {
  const command = new GetObjectCommand({ Bucket: bucket, Key: key });
  const url = await getSignedUrl(s3, command, { expiresIn });
  console.log(`\nPre-signed URL (expires in ${expiresIn}s):\n  ${url.slice(0, 80)}...`);
  return url;
}


async function deleteObject(bucket: string, key: string): Promise<void> {
  await s3.send(new DeleteObjectCommand({ Bucket: bucket, Key: key }));
  console.log(`Deleted: s3://${bucket}/${key}`);
}


// --- Main ---
(async (): Promise<void> => {
  try {
    await createBucket(BUCKET_NAME);
    await uploadObject(BUCKET_NAME, OBJECT_KEY, OBJECT_BODY);
    await listObjects(BUCKET_NAME);
    await downloadObject(BUCKET_NAME, OBJECT_KEY);
    await generatePresignedUrl(BUCKET_NAME, OBJECT_KEY);
    await deleteObject(BUCKET_NAME, OBJECT_KEY);
  } catch (err) {
    const e = err as S3ServiceException;
    console.error(`AWS error: ${e.name} — ${e.message}`);
    console.error("Tip: ensure AWS credentials and region are configured correctly.");
    process.exit(1);
  }
})();
