import {CreateTableCommand, DynamoDBClient} from "@aws-sdk/client-dynamodb"
import {DynamoDBDocumentClient} from "@aws-sdk/lib-dynamodb"

const client = new DynamoDBClient({
    region:"us-east-1",
    endpoint:"http://localhost:8000",
    credentials: {
        accessKeyId: "local",
        secretAccessKey: "local",
    },
})

const dclient = DynamoDBDocumentClient.from(client) 

const createURLsTable = new CreateTableCommand({TableName:"URLs",AttributeDefinitions:[{AttributeName:"shortCode",AttributeType:"S"}],KeySchema:[{KeyType:"HASH",AttributeName:"shortCode"}],BillingMode:"PAY_PER_REQUEST"})
try{
    await dclient.send(createURLsTable)
    console.log("URLs table created")
}catch(error:any){
    if (error.name == "ResourceInUseException")
        console.log("URLs table already created")
    else
        throw error
}

export default dclient

