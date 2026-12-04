# QACHECKLIST

## Prerequisites 
**Git** (cloning repository)
**Docker**
**Node.js and npm**

## Setup 
'''bash
git clone https://github.com/mofex99/stocklens.git
cd stocklens-client
npm install 
npm run dev
Open URL in terminal in web browser

## Manuel QA Checklist
### Stock Search
Entering valid stock returns stock data and metrics
Searching a new stock replaces the previous one
### Invalid Ticker 
Entering non valid stock displays a message to the user without crashing
Empty searches are prevented 
### Loading + Error States
Loading indicator displays
Failed API or rate-limit errors 
### Favorites 
Clicking favorite button adds to the favorite list
Removing from favorites updates 
Favorites stay and update throughout the page
### Industry Filtering 
Selecting industry narrows stocks down to selected industry
Reseting filter restores full list

## Environment Checklist 
PORT=3001
STOCK_SERVICE_URL=http://stock-service:5001
DYNAMODB_ENDPOINT=http://dynamodb-local:8000
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=aws_access_key_id
AWS_SECRET_ACCESS_KEY=secret_access_key
