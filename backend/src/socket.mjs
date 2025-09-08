
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand, DeleteCommand } from "@aws-sdk/lib-dynamodb";


const clientCreds = {
  region: 'us-west-2', 
  forcePathStyle: true
}

export const disconnect = async function (event) {
    const client = new DynamoDBClient(clientCreds);
    const docClient = DynamoDBDocumentClient.from(client);
    const command = new DeleteCommand({
        TableName: "SnkLinkConnections",
        Key: {
            connectionId: event.requestContext.connectionId,
        },
    });

    try {
        await docClient.send(command)
    } catch (err) {
        console.log(err)
        return {
            statusCode: 500
        };
    }
    return {
        statusCode: 200,
    };
}

export const connect = async function (event) {
    const client = new DynamoDBClient(clientCreds);
    const docClient = DynamoDBDocumentClient.from(client);
    const command = new PutCommand({
        TableName: "SnkLinkConnections",
        Item: {
            connectionId: event.requestContext.connectionId,
        },
    });

    try {
        await docClient.send(command)
    } catch (err) {
        console.log(err)
        return {
            statusCode: 500
        };
    }
    return {
        statusCode: 200,
    };
}