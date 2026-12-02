
import type { IComments,  } from "../../common/Types/interfaces.types.js";
import mongoose, { Schema, model, Types } from "mongoose";



const commentSchema = new Schema<IComments>({
    postId: {
        type: Types.ObjectId,
        ref: "Post",
        required: true
    },
    createdBy: {
        type: Types.ObjectId,
        ref: "User",
        required: true
    },
     content: {
            type: String,
            required: true,
            trim: true
        }



})

const Comments = mongoose.model<IComments>('Comments' , commentSchema)
export default Comments