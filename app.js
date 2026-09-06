// Request Object and Request Methods
const http =require('http');
const server = http.createServer((req,res)=>{
    //  if(req.url==='/'){
    //     res.end('welcome to our home page maja me khan kahay');
    //  }
    if(req.method==='GET' && req.url==='/'){
        res.end('welcome home page');
    }
    else if(req.method==='GET' && req.url==='/about'){
        res.end('About page');
    }
    else if(req.method==='POST' && req.url==='/users'){
        res.end('you have posted to  users page ');
    }
    // json me data kaise bheje 
    else if(req.method==='POST' && req.url==='/users2'){
        let body = '';
        req.on('data',chunk=>{
            body+=chunk.toString();
        });
    
    req.on('end',()=>{
        console.log("take the data",body);
        res.writeHead(200 ,{'Content-type': 'application/json'});
        res.end(`give th data  : ${body}`);

    });
}
    else {
        res.statusCode = 404;
        res.end('404 -Page not found');
    }
});

server.listen(5000,()=>{
    console.log('server is listening on port 5000');
});