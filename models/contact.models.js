import mongoose from "mongoose"
import  mongoosePaginate  from "mongoose-paginate-v2"
const contactSchema = mongoose.Schema({
    first_name: {
        type: String
    },
    last_name: {
        type: String
    },
    email: {
        type: String
    },
    mobile_no: {
        type: String
    },
    address: {
        type: String
    },
    profile_image: {
        type: String,
        default: null
    }
    
})
contactSchema.plugin(mongoosePaginate)
const contact = mongoose.model("contact", contactSchema)

export default contact