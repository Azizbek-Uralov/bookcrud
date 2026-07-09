import Book from '../schema/book.schema.js';
import { ApiError } from '../util/ApiError.js';

class BookController {

    async create(req, res){
        try{
            const book = await Book.create(req.body);
            return res.status(201).json(book);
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
            const books = await Book.find();
            return res.status(200).json(books);
        } catch ( error ) {
            const err = {
                statusCode: error.status ? error.status : 500,
                message : error.message ? error.message : 'Internal server error'
            }
            return res.status(err.statusCode).json(err.message)
        }
    }

    async findOne(req, res){
        try{
            const book = await Book.findById(req.params.id);
            if(!book){
                throw new ApiError('Bunday ID li kitob topilmadi');
            }
            return res.status(200).json(book);
        } catch (error){

        }
    }



    async update(req, res){
        try {
            const book = await Book.findByIdAndUpdate(req.params.id, req.body, {new:true} );
            return res.status(200).json(book);
        } catch (error){
            const err = {
                statusCode: error.status ? error.status : 500,
                message : error.message ? error.message : 'Internal Server error'
            }
            return res.status(err.statusCode).json(err.message);
        }
    }

    async findDelete(req, res){
        try{
            await Book.findByIdAndDelete(req.params.id);
            return res.status(200).json({
                message: 'Book deleted'
            });
        } catch (error) {
            const err = {
                statusCode: error.status ? error.status : 500,
                message : error.message ? error.message : 'Internal Server error'
            }
            return res.status(err.statusCode).json(err.message);
        }
    }

}


export default new BookController();