import Author from '../schema/author.schema.js';
import { ApiError } from '../util/ApiError.js';

class AuthorController {
    async create (req, res){
        try{
            const existsNick = await Author.findOne({nick: req.body.nick});
            if(existsNick){
                throw new ApiError('Nick already exists', 409);
            }
            const author = await Author.create(req.body);
            return res.status(201).json(author);
        } catch ( error ){
            const err = {
                statusCode: error.status ? error.status : 500,
                message: error.message ? error.message : 'Internal server error'
            }
            return res.status(err.statusCode).json({
                message: err.message
            });
        }
    }

    async findAll(req, res){
        try{
            const author = await Author.find();
            return res.status(200).json(author);
        } catch (error){
            const err = {
                statusCode: error.status ? error.status : 500,
                message: error.message ? error.message : 'Internal server error'
            }
            return res.status(err.statusCode).json({
                message: err.message
            });
        }
    }

    async findOne(req, res){
        try{
            const author = await Author.findById(req.params.id);
            if(!author){
                throw new ApiError('Author not found', 404);
            }
            return res.status(200).json(author);
        } catch (error){
            const err = {
                statusCode: error.status ? error.status : 500,
                message: error.message ? error.message : 'Internal server error'
            }
            return res.status(err.statusCode).json({
                message: err.message
            });
        }
    }


    async update(req, res){
        try {
            const author = await Author.findByIdAndUpdate(req.params.id, req.body, {new: true});
            return res.status(200).json({message:'success'});
        } catch (error){
            const err = {
                statusCode: error.status ? error.status : 500,
                message: error.message ? error.message : 'Internal server error'
            }
            return res.status(err.statusCode).json({
                message: err.message
            });
        }
    }



    async findDelete(req, res){
        try {
            await Author.findByIdAndDelete(req.params.id);
            return res.status(200).json({
                message: 'User delete'
            });
        } catch (error){
            const err = {
                statusCode: error.status ? error.status : 500,
                message: error.message ? error.message : 'Internal server error'
            }
            return res.status(err.statusCode).json({
                message: err.message
            });
        }
    }
}


export default new AuthorController()