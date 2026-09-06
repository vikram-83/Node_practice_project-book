const http = require("http");

const server = http.createServer((req, res)=>{
    console.log("method :", req.method);
    console.log("URL", req.url);

    if(req.method === "GET" &&  req.url === "/"){
        res.statusCode = 200;
        res.setHeader("Content-type", "text/plain");

        res.end("welcome home");
    } else if(req.method === "GET" && req.url === "/about"){
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/plain"); 
        res.end("About Page");

    }
    else if (req.method === "GET" && req.url === "/api/user") { 
        const user = { 
            name: "Vikram", 
            course: "Node.js" 
        }; 
        res.statusCode = 200; 
        res.setHeader("Content-Type", "application/json"); 
        res.end(JSON.stringify(user));
     } 
     else if (req.method === "POST" && req.url === "/users") 
        { 
            res.statusCode = 201;
             res.end("User created successfully"); 
            } else { 
                res.statusCode = 404;
                 res.end("404 - Page Not Found");
                 }

});
server.listen(5004, () => {
     console.log("Server running at http://localhost:3000"); 
    });