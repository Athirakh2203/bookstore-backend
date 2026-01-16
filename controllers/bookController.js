
// import Stripe from 'stripe';
// const stripe = new Stripe(process.env.paymentKey);const books = require('../models/bookModel')
const stripe = require('stripe')(process.env.paymentKey);
const books=require('../models/bookModel')

exports.addBook=async(req,res)=>{
    console.log("Inside add Books");
   console.log(req.body)
   //object destructuring
   const {title,author,noofpages,imageUrl,price,dprice, abstract,publisher,language,isbn,category}=req.body
   //image file to filename//image file[[....],[....],[....]]
   console.log(req.files)
    const UploadedImages=[]
    req.files.map((item)=>UploadedImages.push(item.filename))
    console.log(UploadedImages);//[img,img,img]
    //get userMail from jwtverification
    const userMail=req.payload
    console.log(userMail);

  try{
      const existingBook=await books.findOne({title,userMail})  
      if(existingBook){
           res.status(402).json("Book Already Existing ...")

      }
      else{
          const newBook= await books({title,author,noofpages,imageUrl,price,dprice, abstract,publisher,language,isbn,category,UploadedImages,userMail})
          await newBook.save()
          res.status(200).json({message:"Book added Successfully",newBook})
      }
  }
  catch(err){
      res.status(500).json("err"+err)
  }
  
    // res.send("Request Received.....")
    
}

exports.getBooks=async(req,res)=>{
    console.log(req.query);
    console.log(req.query.search);
    searchKey = req.query.search
    
    
    try{

        const query={
            title:{$regex:searchKey,
                $options: 'i'
            }
        }
        const allBooks = await books.find(query)
        res.status(200).json(allBooks)
    }
    catch(err){
        res.status(500).json("error"+err)
    }
}


exports.getHomeBooks=async(req,res)=>{
    try{
        const allBooks=await books.find().sort({_id:-1}).limit(4)
        res.status(200).json(allBooks)
    }
    catch(err){
        res.status(500).json("Err"+err)
    }
}

exports.viewBook=async(req,res)=>{
    const { id } = req.params;
    try{
    const viewBook=await books.findOne({_id:id})
    res.status(200).json(viewBook)
    }
   catch(err){
        res.status(500).json("Err"+err)
    }
    
}

exports.buyBook=async(req,res)=>{
    console.log("Inside Payment");
    const{bookDetails}=req.body
    email=req.payload.userMail
    try{
        const existingBook = await books.findByIdAndUpdate(bookDetails._id,{
            title:bookDetails.title,
            author:bookDetails.author,
            noofpages:bookDetails.noofpages,
            imageUrl:bookDetails.imageUrl,
            price:bookDetails.price,
            dprice:bookDetails.dprice,
            abstract:bookDetails.abstract,
            publisher:bookDetails.publisher,
            language:bookDetails.language,
            isbn:bookDetails.isbn,
            category:bookDetails.category,
            UploadedImages:bookDetails.UploadedImages,
            status:"sold",
            userMail:bookDetails.userMail,
            brought:email

        },
    {new:true}
)
const line_items = [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: bookDetails.title,
            description: `${bookDetails.author} | ${bookDetails.publisher}`,
            images: [bookDetails.imageUrl],
            metadata: {
              title: bookDetails.title,
              author: bookDetails.author,
              noofpages: bookDetails.noofpages,
              imageUrl: bookDetails.imageUrl,
              price: bookDetails.price,
              dprice: bookDetails.dprice,
              abstract: bookDetails.abstract,
              publisher: bookDetails.publisher,
              language: bookDetails.language,
              isbn: bookDetails.isbn,
              category: bookDetails.category,
              UploadedImages: bookDetails.UploadedImages,
              status: "sold",
              userMail: bookDetails.userMail,
              brought: email,
            },
          },
          unit_amount: Math.round(Number(bookDetails.dprice) * 100),
        },
        quantity: 1,
      },
    ];
    const session = await stripe.checkout.sessions.create({
  success_url: 'http://localhost:5173/payment-success',
  cancel_url: 'http://localhost:5173/payment-error',
  line_items,
  mode: 'payment',
});
        res.status(200).json({message:"success",session,sessionID:session.id})
    }
    catch(err){
      res.status(500).json("payment error" +err)  
    }
    
}

