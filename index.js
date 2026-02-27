const express = require("express")
const app = express()
const pool = require("./pool"); 
const dotenv = require("dotenv");

dotenv.config();

const port = process.env.PORT || 4000

app.use("/api", require("./routes"))

console.log(process.env.POSTGRES_HOSTNAME)

pool.connect ({
    host:process.env.POSTGRES_HOSTNAME,
    port:process.env.PORT,
    database:process.env.DATABASE_NAME,
    user:process.env.POSTGRES_USERNAME,
    password:process.env.POSTGRES_PASSWORD
}).then(() =>  {
    app.listen(port , ()=> {
    console.log(`SERVER is running on PORT ${port}`)
})

})