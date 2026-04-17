
module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("joinNote", (noteId) => {
      socket.join(noteId);
    });

    socket.on("editNote", ({ noteId, content }) => {
      socket.to(noteId).emit("noteUpdated", {
        content,
        updatedAt: new Date()
      });
    });

    socket.on("disconnect", () => {
      console.log("Disconnected:", socket.id);
    });
  });
};