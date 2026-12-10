
import dotenv from "dotenv";
import app from "./index.js";
import db from "./db.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

(async()=>{
    try{
        await db.getConnection();
        console.log("Database connected successfully"); 
        
    } catch (error) {
        console.error("failed to start the server", error);

    }
});
app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });