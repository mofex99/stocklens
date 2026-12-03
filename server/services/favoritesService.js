import {
    PutCommand,
    ScanCommand,
    QueryCommand,
    DeleteCommand
} from "@aws-sdk/lib-dynamodb";

import { docClient } from "../config/dynamodb.js";

const TABLE_NAME = "FavoriteStocks";

export async function addFavorite(stock) {
    const item = {
        ticker: stock.ticker.trim().toUpperCase(),
        companyName: stock.companyName,
        industry: stock.industry || "Unknown",
        peRatio: stock.peRatio ?? null,
        growthRate: stock.growthRate ?? null,
        pegRatio: stock.pegRatio ?? null,
        createdAt: new Date().toISOString()
    };

    await docClient.send(
        new PutCommand({
            TableName: TABLE_NAME,
            Item: item
        })
    );

    return item;
}

export async function getFavorites(industry) {
    const params = {
        TableName: TABLE_NAME
    };

    if (industry) {
        params.IndexName = "industry-index";
        params.KeyConditionExpression = "#industry = :industry";
        params.ExpressionAttributeNames = {
            "#industry": "industry"
        };
        params.ExpressionAttributeValues = {
            ":industry": industry
        };
    }

    const items = [];

    do {
        const result = await docClient.send(
            industry
                ? new QueryCommand(params)
                : new ScanCommand(params)
        );

        items.push(...(result.Items || []));
        params.ExclusiveStartKey = result.LastEvaluatedKey;
    } while (params.ExclusiveStartKey);

    return items;
}

export async function deleteFavorite(ticker) {
    await docClient.send(
        new DeleteCommand({
            TableName: TABLE_NAME,
            Key: {
                ticker: ticker.trim().toUpperCase()
            }
        })
    );
}