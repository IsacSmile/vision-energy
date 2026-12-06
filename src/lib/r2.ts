import 'server-only';
import { S3Client, PutObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import { env } from '@/lib/env';

function getR2Config() {
  const accountId = env.R2_ACCOUNT_ID?.trim();
  const accessKeyId = env.R2_ACCESS_KEY_ID?.trim();
  const secretAccessKey = env.R2_SECRET_ACCESS_KEY?.trim();
  const bucketName = env.R2_BUCKET_NAME?.trim();
  const publicUrl = env.R2_PUBLIC_URL?.trim().replace(/\/+$/, '');

  if (!accountId || !accessKeyId || !secretAccessKey || !bucketName || !publicUrl) {
    return null;
  }

  return { accountId, accessKeyId, secretAccessKey, bucketName, publicUrl };
}

export function isR2Configured(): boolean {
  return getR2Config() !== null;
}

export function isR2Url(url?: string | null): boolean {
  if (!url || typeof url !== 'string') return false;
  const publicUrl = env.R2_PUBLIC_URL?.trim().replace(/\/+$/, '');
  return Boolean(
    (publicUrl && url.startsWith(publicUrl)) || /\.r2\.dev\//i.test(url)
  );
}

function createR2Client(accountId: string, accessKeyId: string, secretAccessKey: string) {
  return new S3Client({
    region: 'auto',
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId,
      secretAccessKey,
    },
  });
}

/**
 * Uploads a buffer to Cloudflare R2 and returns its public URL and object key.
 */
export async function uploadToR2(
  key: string,
  body: Buffer,
  contentType: string
): Promise<{ url: string; key: string }> {
  const cfg = getR2Config();
  if (!cfg) {
    throw new Error('Cloudflare R2 is not configured.');
  }

  const client = createR2Client(cfg.accountId, cfg.accessKeyId, cfg.secretAccessKey);
  await client.send(
    new PutObjectCommand({
      Bucket: cfg.bucketName,
      Key: key,
      Body: body,
      ContentType: contentType,
      CacheControl: 'public, max-age=31536000, immutable',
    })
  );

  return {
    url: `${cfg.publicUrl}/${key}`,
    key,
  };
}

/**
 * Deletes an object from Cloudflare R2 given its public URL or object key.
 */
export async function deleteFromR2(keyOrUrl: string): Promise<boolean> {
  const cfg = getR2Config();
  if (!cfg || !keyOrUrl) return false;

  let key = keyOrUrl;
  if (keyOrUrl.startsWith(cfg.publicUrl)) {
    key = keyOrUrl.slice(cfg.publicUrl.length).replace(/^\/+/, '');
  } else if (/^https?:\/\/[^/]+\.r2\.dev\//i.test(keyOrUrl)) {
    key = keyOrUrl.replace(/^https?:\/\/[^/]+\.r2\.dev\//i, '');
  }

  if (!key || key.startsWith('http')) return false;

  const client = createR2Client(cfg.accountId, cfg.accessKeyId, cfg.secretAccessKey);
  await client.send(
    new DeleteObjectCommand({
      Bucket: cfg.bucketName,
      Key: key,
    })
  );

  return true;
}

