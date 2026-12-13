const http = require("http");

const server = http.createServer((req, res) => {
  
    res.setHeader("Content-Type", "application/json");

    if (req.method === "GET" && req.url === "/api/user") {
        const user = {
            name: "vikram",
            course: "Node.js", 
            
            status: "Learning"   
        };
        res.statusCode = 200;
        return res.end(JSON.stringify(user)); 
    }
    

    else if (req.method === "GET" && req.url === "/api/products") {
        const products = [
            {
                id: 1,
                name: "laptop"
            }
        ];
        res.statusCode = 200;
        return res.end(JSON.stringify(products));
    } 
    

    else { 
        res.statusCode = 404; 
        return res.end(JSON.stringify({ message: "404 - Page Not Found" })); 
    }
});

server.listen(5003, () => {
    console.log("server running on the port 5003");
});
