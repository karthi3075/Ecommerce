const mongoose = require("mongoose")
const orderSchema = new mongoose.Schema({
    mobile: {
        type: String,
        required: true
    },
    total: {
        type: Number,
        required: true
    },
    products: [{
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true
        },
        quantity: {
            type: Number,
            required: true
        },
        price: {
            type: Number,
            required: true
        }
    }],
    status: {
        type: String,
        required: true,
        default: "pending"
    },
    address: {
        door_no: {
            type: String,
            required:true
        },
        street: {
            type: String,
            required:true
        },
        village_city: {
            type: String,
            required:true
        },
        taluke: {
            type: String,
            required:true
        },
        district: {
            type: String,
            required:true
        },
        state: {
            type: String,
            required:true
        },
        pinCode: {
            type: Number,
            required:true
        }
    }
})

const Order = mongoose.model("Order", orderSchema)
module.exports = Order