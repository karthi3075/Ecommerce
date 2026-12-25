// const multer=require("multer")
// const path=require("path")

// const storage=multer.diskStorage({
//     destination:(req,file,cb)=>{
//         cb(null,"uploads/")
//     },
//     filename:(req,file,cb)=>{
//         const file_name=Date.now()+path.extname(file.originalname)
//         cb(null,file_name)
//     }
// })
// const upload=multer({storage})
// module.exports=upload    

const multer=require("multer")
const path=require("path")

const storage=multer.memoryStorage()
const upload=multer({storage})
module.exports=upload