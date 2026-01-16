const mongoose = require('mongoose')

mongoose.connect(process.env.DBConnectionString).then(res=>{
    console.log("MongoDb connected.....");
    
})
.catch(err=>{
    console.log("MongoDB connection error"+err);
    
})