import crypto from 'crypto';
import QRCode from 'qrcode';
import { DynamoDBClient, PutItemCommand } from "@aws-sdk/client-dynamodb";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";


/**
 * A simple example includes a HTTP post method to generate QR codes.
 */
export const handler = async (event) => {
    if (event.httpMethod !== 'POST') {
        throw new Error(`postMethod only accepts POST method, you tried: ${event.httpMethod} method.`);
    }
    // All log statements are written to CloudWatch
    console.info('received:', event);

    // Get id and name from the body of the request
    const body = JSON.parse(event.body);

    const response = {
        statusCode: 200,
        body: JSON.stringify(body)
    };

    // All log statements are written to CloudWatch
    console.info(`response from: ${event.path} statusCode: ${response.statusCode} body: ${response.body}`);
    return response;
};

/**
 * A simple example includes a HTTP post method to generate QR codes.
 */
export const generateQRCode = async (event) => {
    try {
        // All log statements are written to CloudWatch
        console.log(process.env.QR_TABLE_NAME)
        console.info('received:', event);
        const creds = {
            endpoint: 'http://host.docker.internal:4566', 
            region: 'us-west-2', 
            forcePathStyle: true,
            aws_access_key_id: "anything",
            aws_secret_access_key: "anything"
        }
        const dbClient = new DynamoDBClient(creds);
        const s3Client = new S3Client(creds);

        // Generate QR code from text and base64 endcode
        const { urlText, userText = "" } = JSON.parse(event.body);
        const codeId = crypto.randomUUID();
        const code = await QRCode.toDataURL(urlText);
        const base64Data = new Buffer.from(code.replace(/^data:image\/\w+;base64,/, ""), 'base64');

        // Send to S3
        const s3Params = {
            Body: base64Data,
            Bucket: "snk-links-bucket",
            Key: `qr-codes/${codeId}.png`
        };
        console.log('creating S3 object...');
        const command = new PutObjectCommand(s3Params);
        const s3Response = await s3Client.send(command);
        console.log(s3Response);

        // Send to DynamoDB
        //const qrCodeUrl = `https://${s3Params.Bucket}.s3.amazonaws.com/${s3Params.Key}`;
        const qrCodeUrl = `http://snk-links-bucket.s3.us-west-2.localhost.localstack.cloud:4566/qr-codes/${codeId}.png`;
        const dbParams = {
            TableName: "QrCodes",
            Item: {
                codeId: { S: codeId },
                dateCreated: { S: new Date().toISOString() },
                qrCodeUrl: { S: qrCodeUrl },
                text: { S: urlText },
                user: { S: userText }
            },
        };
        console.log('Creating DynamoDB item...');
        const dbCommand = new PutItemCommand(dbParams);
        await dbClient.send(dbCommand);
        console.log(`Successfully created QR code with id ${codeId} and url ${qrCodeUrl}`);
        return {
            statusCode: 200,
            body: JSON.stringify({ qrCodeUrl, codeId }),
            headers: {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*"
            }
        };
    } catch (error) {
        console.error('Error generating QR code:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Failed to generate QR code' }),
        };
    }
};
