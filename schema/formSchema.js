import mongoose from "mongoose"
const formSchema = mongoose.Schema({
    fullname: {
        type: String,
        required: [true, "Name is required"],
        trim: true,
        minlength: [2, "Name must be atleast 2 characters"]
    },
    email: {
        type: String,
        required: [true, "Email is required"],
    },
    branch:{type:String},
    year:{type:String},
    phone: {
        type: String,
        required: [true, "Phone No. is required"],
    }

},
    {versionKey: false }
)
export default formSchema