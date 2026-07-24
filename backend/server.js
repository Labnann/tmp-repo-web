const http = require("http");



function handle(req, res){
  console.log(req.method, req.url);
    if (req.url === "/register" && req.method === "POST") {
    	let body = "";
    	req.on("data", piece=> {
    		body += piece;
    	});
  
    	req.on("end", () => {
    	  console.log(body);
          res.writeHead(200, {
    	    "content-type": "text/plain"
    	  });
    	  res.end("Data received" + body);
    	});
    	return;
    }
    res.writeHead(404);
    res.end("Not Found");
}


const server = http.createServer(handle);
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
