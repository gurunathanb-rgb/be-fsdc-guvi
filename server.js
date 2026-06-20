//import http module
const http = require('http')

// create http server
const server = http.createServer((request,response) => {
response.write('Node js using nodemon library')
response.end()
})
// run the http server
server.listen(3001,'localhost',()=>{
  console.log("The server is running @ http://localhost:3001")
})