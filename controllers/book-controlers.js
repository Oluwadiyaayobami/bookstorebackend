const ceratebook = require('../models/books.js')


const getallbooks = async (req,res)=>{
    try{
       const allbook = await ceratebook.find({})
           if(allbook.length >  0){
              res.send(allbook)

            }
            else{
            res.status(404).send({
            message : 'not found',
            })
        }
    }    
    catch(error){
        console.log(error)

    }

}
const getallbooksbyid = async (req,res)=>{
    try{
        const bookid = req.params.id;
        const getbookid = await ceratebook.findById(bookid)

        if(getbookid){
            res.status(200).json({
                message: 'book found',
                bookinformation: getbookid
            })
            res.json(getbookid)
        }
    }
    catch(error){
        console.log(error)

    }
    
    

    
}
const addbooks = async (req,res)=>{
    try{
    const ceratebooks = await ceratebook.create({
            title: 'The Alchemist',
            author: 'Paulo Coelho',
            genre: 'Adventure',
            publishedYear: 1998,
            pages: 208,
            language: 'English',
            available: true
    
        
        })
        
        res.json(ceratebooks)
        console.log('book added',ceratebooks)
    }
catch(error){
    console.error(error)

}

    
}
const updatebook = async (req,res)=>{
    try{
        let id = req.params.id
        const getbook = await ceratebook.findByIdAndUpdate(id,{title:'The book' },{new :true})
            
        res.json(getbook)
    }

    catch(error){
        console.log(error)
    }
    
}
const deletbook = async (req,res)=>{
    try{
        const id = req.params.id
        const deletetinformation =  await ceratebook.findByIdAndDelete(id)
        
        if(deletetinformation){
            res.status(200).send('book information deleted ')
        }
        else{
            res.send('book does not exist in our collection')
        }
    }
    catch(error){
        console.log('internal service error',error)
    }
    
}
module.exports = {getallbooks, getallbooksbyid, addbooks,updatebook,deletbook}