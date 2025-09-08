import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand } from "@aws-sdk/lib-dynamodb";
import { ApiGatewayManagementApiClient, PostToConnectionCommand, GetConnectionCommand } from "@aws-sdk/client-apigatewaymanagementapi";

const clientCreds = {
  region: 'us-west-2', 
  forcePathStyle: true
}

export const sendMessage = async function (event) {
    const client = new DynamoDBClient(clientCreds);
    const docClient = DynamoDBDocumentClient.from(client);
    const ddbcommand = new ScanCommand({
        TableName: "SnkLinkConnections"
    })

    let connections;
    try {
        connections = await docClient.send(ddbcommand);
    } catch (err) {
        console.log(err)
        return {
            statusCode: 500,
        };
    }

    const callbackAPI = new ApiGatewayManagementApiClient({
        apiVersion: '2018-11-29',
        endpoint: 'https://' + event.requestContext.domainName + '/' + event.requestContext.stage,
    });

    const message = JSON.parse(event.body).message;

    const sendMessages = connections.Items.map(async ({ connectionId }) => {
        if (connectionId !== event.requestContext.connectionId) {
            try {
                await callbackAPI.send(new PostToConnectionCommand(
                    { ConnectionId: connectionId, Data: message, }
                ));
            } catch (e) {
                console.log(e);
            }
        }
    });

    try {
        await Promise.all(sendMessages)
    } catch (e) {
        console.log(e);
        return {
            statusCode: 500,
        };
    }

    return { statusCode: 200 };
};


export const defaultMessage = async function (event) {
    let connectionInfo;
    let connectionId = event.requestContext.connectionId;

    const callbackAPI = new ApiGatewayManagementApiClient({
        apiVersion: '2018-11-29',
        endpoint: 'https://' + event.requestContext.domainName + '/' + event.requestContext.stage
    });

    try {
        connectionInfo = await callbackAPI.send(new GetConnectionCommand(
            { ConnectionId: event.requestContext.connectionId }
        ));
    } catch (e) {
        console.log(e);
    }

    connectionInfo.connectionID = connectionId;

    await callbackAPI.send(new PostToConnectionCommand(
        {
            ConnectionId: event.requestContext.connectionId,
            Data:
                'Use the sendmessage route to send a message. Your info:' +
                JSON.stringify(connectionInfo)
        }
    ));
    return {
        statusCode: 200,
    };
};