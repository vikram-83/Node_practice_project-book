const http = require('http');

const Server = http.createServer((req,res)=>{
    if(req.mathed === 'GET' && req.url === '/'){
        res.end('Welcome to the home page ');
    }
    else if(req.methed === 'GET' && req.url === '/about'){
        res.end('About page');
    }
    else if(req.methed === 'POST' && req.url === '/users'){
        res.end('you have posted to the user page');

    }
    else if(req.method === "POST" && req.url=== "/users2"){
        let body = '';
        req.on('data', chunk=>{
            body+=chunk.toString();
        });
        req.on('end',()=>{
            console.log("take the data", body);
            res.writeHead(200 , {'Content-type': 'application/json'});
            res.end(`give the data : ${body}`);
            

        });
    }
    else {
        res.statusCode = 404;
        res.end('404 -page not found');
    }
});

Server.listen(500, ()=>{
    console.log("server is listening on the port 5000");
});