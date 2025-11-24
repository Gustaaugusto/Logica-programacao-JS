
createStringConnection("db_products", "Gustinha", "021124")

function createStringConnection(databaseName, user, pass){
console.log(`connect:DBCONNECT;user=${user};pass=${pass};initial_database=${databaseName}`)

}