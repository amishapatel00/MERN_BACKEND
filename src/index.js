// import mongoose, { connect } from "mongoose";
// import { DB_NAME } from "./constants";
import connectDB from "./db/index.js";
import dotenv, { config } from "dotenv";


dotenv.config({
          path: './.env'
})

connectDB()

.then(()=>{
          App.listen(process.env.PORT|| 8000,()=>{
                    console.log(`Server is running at port ${process.env.PORT}`);
          })
})
.catch((error=>{
          console.log("MongoDB connection failed",error);
}))







// ;(async()=>{
//           try {
//                     await mongoose.connect(`${process.env.MONGODB_URI}`/$(DB_NAME))
                    
//           } catch (error) {
//                     console.error("ERROR",error);
//                     throw err;
                    
//           }

// })()