const http = require('http');
// Status Codes
const server = http.createServer((req,res)=>{
    if(req.url === "/succes"){
        res.statusCode = 200;
        res.end("succes");
    }
    else if (req.url === "/created"){
        res.statusCode = 201;
        res.end("Resourse created");
    }
    else if (req.url === "/error") { 
        res.statusCode = 500;
        res.end("Internal Server Error"); }
    else { 
        res.statusCode = 404;
         res.end("404 - Page Not Found"); 
        }
});

server.listen(5001, ()=>{
    console.log("server is listening on port 5001");
});