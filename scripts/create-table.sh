#!/usr/bin/env bash

set -e

export AWS_ACCESS_KEY_ID=local
export AWS_SECRET_ACCESS_KEY=local

aws dynamodb create-table \
  --table-name FavoriteStocks \
  --attribute-definitions \
    AttributeName=ticker,AttributeType=S \
    AttributeName=industry,AttributeType=S \
  --key-schema \
    AttributeName=ticker,KeyType=HASH \
  --global-secondary-indexes '[
    {
      "IndexName": "industry-index",
      "KeySchema": [
        {
          "AttributeName": "industry",
          "KeyType": "HASH"
        }
      ],
      "Projection": {
        "ProjectionType": "ALL"
      }
    }
  ]' \
  --billing-mode PAY_PER_REQUEST \
  --endpoint-url http://localhost:8000 \
  --region us-east-1 \
  --no-cli-pager