// Headers
const http = require("http");

const server = http.createServer((req, res) =>{
    if(req.url === "/html"){
        res.setHeader("content-type","text/html");
        res.end(`
        <h1>welcome to HTML page</h1>
        <p>this  responce is thml.</p>
        `)
    }
    else if(req.url === "/json"){
        res.setHeader("Content-type", "application/json");
        const data = {
            name : "vikram",
            course : "B.tech cse"
          
        }

        const data2 = {
            age  : "20",
            batch : "2023-2027"

        }
        res.end(JSON.stringify(data));
    }
    else {
        res.statusCode = 404;
        res.end("page not found");
    }
    

});
server.listen(5002,()=>{
    console.log("server is running on the port 5002");

});


