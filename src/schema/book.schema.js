import { model, Schema, Types } from 'mongoose';


const bookSchema = new Schema({
    id: {type: Types.ObjectId},
    name: {type: String},
    pryce: {type: Number},
    year: {type: Date, nullable: true}
}, {timestamps: true, versionKey:false});

export default model ('book', bookSchema);