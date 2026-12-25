const express=require("express")
const auth=require("../middleware/auth")
const User = require("../models/registration")
const upload=require("../middleware/upload")
const cloudinary=require("../config/cloudinary")
const router=express.Router()

router.get("/view",auth,async(req,res)=>{
    const mobile=req.user.mobile
    try{
        const user=await User.findOne({mobile}).select("-password")
        if (!user) {
            return res.status(404).json({
                status: false,
                message: "User not found"
            });
        }
        res.status(200).json({
            status:true,
            user:user
        })
    }catch(error){
        console.log(error.message)
        res.status(500).json({
            status:false,
            message:error.message
        })
    }
})


router.patch("/update", auth, upload.single("profileImg"), async (req, res) => {
    const { name, email, mobile,door_no,street,village_city,taluke,district,state,pinCode } = req.body
    const id = req.user.id
    const response=await User.findOne({_id:id}).select("img_public_id")
    console.log(response.img_public_id)
    if(response.img_public_id){
        await cloudinary.uploader.destroy(response.img_public_id)
    }
    try {
        const updateData = {
            name,
            email,
            mobile,
            door_no,
            street,
            village_city,
            taluke,
            district,
            state,
            pinCode
        }

        if (req.file) {

            const profileImg = req.file
            const imageResult = await new Promise((resolve, reject) => {
                const stream = cloudinary.uploader.upload_stream({
                    resource_type: "image",
                    folder: "products",
                    public_id: Date.now().toString()
                }, (error, result) => {
                    if (error) {
                        reject(error)
                    } else {
                        resolve(result)
                    }
                })
                stream.end(profileImg.buffer)
            })
            updateData.img_url=imageResult.secure_url
            updateData.img_public_id=imageResult.public_id
        }

        await User.findByIdAndUpdate(
            { _id: id },
            { $set: updateData },
            { new: true }
        )

        res.status(200).json({
            status: true,
            message: "updated"
        })
    } catch (error) {
        res.status(500).json({
            status: false,
            message: "not updated"
        })
    }
})
module.exports=router
