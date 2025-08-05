const { sum } = require("./maths")
const http = require("http")
const users=require("./MOCK_DATA.json")


console.log(users.length)
const PORT=4001

const server=http.createServer((req,res)=>{
    console.log(req.method,"req")
    res.end("hello world !")
})

server.listen(PORT,'localhost',()=>{
    console.log(`Server is running at http://localhost:${PORT}`)
})

// console.log(sum(1,2))