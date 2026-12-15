import { GetObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const SIGNED_URL_EXPIRY_SECONDS = 120;

export function isValidMediaKey(key: string): boolean {
  if (!key || key.length > 256) return false;
  if (key.startsWith('/') || key.includes('..') || key.includes('\\')) {
    return false;
  }
  return /^[a-zA-Z0-9._/-]+$/.test(key);
}

export async function createSignedMediaUrl(mediaKey: string): Promise<{
  configured: boolean;
  url: string | null;
  expiresIn: number;
  error?: string;
}> {
  const endpoint = process.env.S3_ENDPOINT;
  const region = process.env.S3_REGION || 'us-east-005';
  const accessKeyId = process.env.S3_ACCESS_KEY_ID;
  const secretAccessKey = process.env.S3_SECRET_ACCESS_KEY;
  const bucket = process.env.S3_BUCKET || 'royal-house-media';

  if (!endpoint || !accessKeyId || !secretAccessKey) {
    return {
      configured: false,
      url: null,
      expiresIn: 0,
      error: 'Private media storage is not configured yet.',
    };
  }

  try {
    const client = new S3Client({
      region,
      endpoint,
      credentials: {
        accessKeyId,
        secretAccessKey,
      },
    });

    const command = new GetObjectCommand({
      Bucket: bucket,
      Key: mediaKey,
    });

    const url = await getSignedUrl(client, command, {
      expiresIn: SIGNED_URL_EXPIRY_SECONDS,
    });

    return {
      configured: true,
      url,
      expiresIn: SIGNED_URL_EXPIRY_SECONDS,
    };
  } catch (err) {
    return {
      configured: true,
      url: null,
      expiresIn: 0,
      error: err instanceof Error ? err.message : 'Unable to generate signed media URL.',
    };
  }
}
