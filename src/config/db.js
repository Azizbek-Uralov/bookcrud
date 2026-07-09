import { connect } from 'mongoose';
import { env } from './index.js'

export async function connectDB (){
    try{
        await connect(env.MONGO_URI)
        console.log("databse conneced");
    } catch(err){
        console.log("Error on db.js faylida");
    }
}