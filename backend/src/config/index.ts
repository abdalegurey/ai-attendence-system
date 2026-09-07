
import dotenv from "dotenv"

dotenv.config();


export const config={

    env:process.env.NODE_ENV || "development",
    port:process.env.PORT || 8000,
   
    database:{
        url:process.env.DATABASE_URL || "mongodb://127.0.0.1:27017/fullstack"
    },
      frontendUrl:
    process.env.NODE_ENV === "production" ? process.env.FRONTEND_URL : "http://localhost:3000",

      jwt: {
    secret: process.env.JWT_SECRET || "dev-secret",
    expiresIn: process.env.JWT_EXPIRES_IN || "3m",
    refreshSecret: process.env.JWT_REFRESH_SECRET || "dev-refresh-secret",
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || "7d",
  },


  
} 