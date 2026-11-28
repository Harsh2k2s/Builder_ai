import mongoose from "mongoose";

export async function connectToDatabase(){ //create a function connectToDatabase()
    mongoose.connection.on('connected',()=>{ //just add mongoose.connection.on(),in this just add the event name connected,so we are creating one event or registring one event,so when this connected event occured in this case it will execute this function()=>{},& here we will display a message
        console.log("Successfully connected to MongoDB.")//so just add console.log(),& provide the message
    })
    await mongoose.connect(process.env.MONGODB_URI)//in this connect method simply provide the connection string from the environment variable(so just add process.env.MONGODB_URI from db.js)
}
//so we have created this function,that will help us to connect with the mongoDB database



//just add mongoose.connection.on(),in this just add the event name connected,so we are creating one event or registring one
//  event,so when this connected event occured in this case it will execute this function()=>{},& here we will display a 
// message