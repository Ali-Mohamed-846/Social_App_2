import {Router, type Request} from 'express'
import { responseFormatter } from '../../Middlewares/response-formatter.middleware.js';
import type { IAuthRequest, IUpdateProfile } from "../../common/Types/interfaces.types.js";
import { validation } from "../../Middlewares/validation.middleware.js";
import { updateProfile } from ".././Auth/auth.validation.js";
import { authenticate } from '../../Middlewares/authentication.middleware.js';
import { multerUpload } from '../../Middlewares/multer.middleware.js';
import commentsService from './comments.service.js';
import { Types } from 'mongoose';
import { BadRequestException } from '../../common/Utils/Errors/exception.error.js';

const commentsController = Router()

commentsController.post('/create-comment/:postId', authenticate, responseFormatter(async (req: Request) => {
    const {content}  = req.body
   const postId = req.params.postId as string
       if (!Types.ObjectId.isValid(postId)) {
       throw new BadRequestException("Invalid Post ID", null, "ID_INVALID");}
     const user = (req as IAuthRequest).authUser
    const result = await commentsService.createComment(content,user._id,new Types.ObjectId(postId))
  return {  message: "Comment created successfully",  data: result,  statusCode: 201}
  }
))
commentsController.get("/comment/:commentId",authenticate, responseFormatter(async (req: Request) => {
    const commentId = req.params.commentId as string
    const result = await commentsService.getComment(new Types.ObjectId(commentId));

    return {
        message: "Comment",
        data: result,
        statusCode: 200 };
}));

commentsController.patch("/comment-update/:commentId",authenticate, responseFormatter(async (req: IAuthRequest) => {
    const {content} = req.body
  const commentId = req.params.commentId as string
 const result = await commentsService.updateComment(new Types.ObjectId(commentId),req.authUser._id,{content});

    return { message: "Comment updated successfully", data: result, statusCode: 200 };
}));


commentsController.get("/all-post-comments/:postId",authenticate, responseFormatter(async (req: Request) => {
     const postId = req.params.postId as string
 if (!Types.ObjectId.isValid(postId)) {
            throw new BadRequestException("Invalid ID",  null, "ID_INVALID");
        }
    const result = await commentsService.getPostComments(new Types.ObjectId(postId));

    return {message: "All Post Comments", data: result, statusCode: 200};
}));



commentsController.delete("/:commentId",authenticate, responseFormatter(async (req: Request) => {
       const user = (req as IAuthRequest).authUser 
         const commentId = req.params.commentId as string
    const result = await commentsService.deleteComment(new Types.ObjectId(commentId), user._id,);

    return {  message: "Comment deleted successfully",  data: result,  statusCode: 200 };

}));
  


export default commentsController;