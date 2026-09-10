# URL shortener API

A RESTful URL shortener API built with TypeScript, Express and Amazon DynamoDb

This project was made as a demonstration of my backend skills, the goal is to make it as close to a real application as possible

## Features:
- GET, PUT and DELETE shortened URLs
- Custom aliases
- Validation and normalization

## Future Plans:
- Users authentication and authorization
- Upgrade Service/Domain rules and workflow
- Containerize
- Unit Tests
- Customizable dynamodb connection

## Tech Stack
- TypeScript
- Express
- Amazon DynamoDB
- ZOD

## Architecture
The application follows a layered architecture to keep HTTP handling, business logic, domain rules, and persistence concerns separated.

### workflow
This is the path followed by a valid request

    client -> routes -> controller -> service -> repository -> DynamoDB

If any error is detected in the middle of these an app error is thrown and the application sends a failure response to the user


## How to use:
### 1. Start DynamoDB Local with port 8000
    docker run -p 8000:8000 amazon/dynamodb-local
### 2. Start the application
    npm install
    npm run build-and-start
### 3. Access the API UI at: 
    http://127.0.0.1:3000
       

## The API

### Create shortened URL
    POST /api/shorten

Headers:
    
    'Content-Type':'application/json'

Example request:

    {
        "longURL":"https://example.com",
        "customAlias":"Abc123"
    }
longURL must be a valid http or https URL   
customAlias must be a 6-character alphanumeric string, if ommited a random 6-character code is generated

success response: 

    201
    {
        "shortURLCode":"Abc123"
    }
<br>

### Delete a shortened URL
    DELETE /api/:shortCode
    
response:
    
    204
<br>

### Get URL from short code
    GET /api/:shortCode

response:
    
    201
    {
        "longURL":"https://example.com"
    }

<br>

### Redirection
    GET /:shortCode
This will return a 301 with a redirect to the respective link 
