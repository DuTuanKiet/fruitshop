require("dotenv").config()

const http = require("http")
const { Server } = require("socket.io")

const app = require("./app")
const recommendationService = require("./services/recommendationService")
const PORT = process.env.PORT || 5000
/* ================= HTTP SERVER ================= */
const server = http.createServer(app)
/* ================= SOCKET ================= */
const io = new Server(server,{
  cors:{
    origin:"http://localhost:5173"
  }
})
io.on("connection",(socket)=>{
  console.log("Socket connected:",socket.id)
  /* user xem sản phẩm */
  socket.on("view_product", async (data)=>{
    try{
      const rec = await recommendationService.recommendProducts(
        data.userId
      )
      socket.emit("recommend_update",rec)
    }
    catch(err){
      console.error("Socket recommend error:",err)
    }
  })
  socket.on("disconnect",()=>{
    console.log("Socket disconnected:",socket.id)
  })
})
/* ================= START SERVER ================= */
server.listen(PORT,()=>{
  console.log(`Server running on http://localhost:${PORT}`)
})