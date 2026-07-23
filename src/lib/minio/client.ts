import * as Minio from "minio";

let client: Minio.Client | null = null;

export function getMinioClient() {
  if (client) return client;

  const endPoint = process.env.MINIO_ENDPOINT ?? "127.0.0.1";
  const port = Number(process.env.MINIO_PORT ?? 9000);
  const useSSL = process.env.MINIO_USE_SSL === "true";
  const accessKey = process.env.MINIO_ACCESS_KEY ?? "zaytoon";
  const secretKey = process.env.MINIO_SECRET_KEY ?? "zaytoon_secret_change_me";

  client = new Minio.Client({
    endPoint,
    port,
    useSSL,
    accessKey,
    secretKey,
  });

  return client;
}

export function getBucket() {
  return process.env.MINIO_BUCKET ?? "zaytoon-media";
}

export function publicObjectUrl(objectKey: string) {
  const base =
    process.env.MINIO_PUBLIC_URL ??
    `http://127.0.0.1:9000/${getBucket()}`;
  return `${base.replace(/\/$/, "")}/${objectKey.replace(/^\//, "")}`;
}

export async function ensureBucket() {
  const minio = getMinioClient();
  const bucket = getBucket();
  const exists = await minio.bucketExists(bucket);
  if (!exists) {
    await minio.makeBucket(bucket, "us-east-1");
  }
}

export async function uploadObject(
  objectKey: string,
  buffer: Buffer,
  contentType: string
) {
  await ensureBucket();
  const minio = getMinioClient();
  await minio.putObject(getBucket(), objectKey, buffer, buffer.length, {
    "Content-Type": contentType,
  });
  return publicObjectUrl(objectKey);
}

export async function getSignedUrl(objectKey: string, expirySeconds = 3600) {
  const minio = getMinioClient();
  return minio.presignedGetObject(getBucket(), objectKey, expirySeconds);
}

export async function removeObject(objectKey: string) {
  const minio = getMinioClient();
  await minio.removeObject(getBucket(), objectKey);
}
