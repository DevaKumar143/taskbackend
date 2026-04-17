const http = require("http");
const { Server } = require("socket.io");

const app = require("./app");  

const port = 8080;

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});


require("./sockets/noteSocket")(io);

server.listen(port, () => {
  console.log(`Server running on ${port}`);
});