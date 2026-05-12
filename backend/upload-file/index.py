import json
import base64
import os
import uuid
import boto3
from datetime import datetime


def handler(event: dict, context) -> dict:
    """Upload PDF or Word file to S3 storage. Returns the CDN URL of the uploaded file."""

    if event.get("httpMethod") == "OPTIONS":
        return {
            "statusCode": 200,
            "headers": {
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "POST, OPTIONS",
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Max-Age": "86400",
            },
            "body": "",
        }

    body = json.loads(event.get("body") or "{}")
    file_data = body.get("file")
    file_name = body.get("name", "document")
    file_type = body.get("type", "application/octet-stream")

    if not file_data:
        return {
            "statusCode": 400,
            "headers": {"Access-Control-Allow-Origin": "*"},
            "body": json.dumps({"error": "No file data provided"}),
        }

    # Decode base64
    if "," in file_data:
        file_data = file_data.split(",", 1)[1]
    file_bytes = base64.b64decode(file_data)

    # Build unique S3 key
    ext = os.path.splitext(file_name)[1].lower() or ".bin"
    unique_id = uuid.uuid4().hex[:12]
    timestamp = datetime.utcnow().strftime("%Y%m%d")
    s3_key = f"uploads/{timestamp}/{unique_id}{ext}"

    s3 = boto3.client(
        "s3",
        endpoint_url="https://bucket.ezst.app",
        aws_access_key_id=os.environ["AWS_ACCESS_KEY_ID"],
        aws_secret_access_key=os.environ["AWS_SECRET_ACCESS_KEY"],
    )

    s3.put_object(
        Bucket="files",
        Key=s3_key,
        Body=file_bytes,
        ContentType=file_type,
        ContentDisposition=f'inline; filename="{file_name}"',
    )

    cdn_url = f"https://cdn.ezst.app/projects/{os.environ['AWS_ACCESS_KEY_ID']}/bucket/{s3_key}"

    return {
        "statusCode": 200,
        "headers": {"Access-Control-Allow-Origin": "*"},
        "body": json.dumps({
            "url": cdn_url,
            "name": file_name,
            "size": len(file_bytes),
            "type": file_type,
            "key": s3_key,
        }),
    }
