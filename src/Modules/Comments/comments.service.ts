import { BadRequestException, NotFoundException } from "../../common/Utils/Errors/exception.error.js";
import { Types } from "mongoose";
import CommentsRepository from "../../DB/Repositories/comments.repository.js";
import PostsRepository from "../../DB/Repositories/posts.repository.js";



class CommentService {

private commentRepo = new CommentsRepository()
private postRepo = new PostsRepository()

    createComment = async (content:string,createdBy:Types.ObjectId,postId:Types.ObjectId) => {

        const post = await this.postRepo.findDocumentById(new Types.ObjectId(postId));

        if (!post) {
            throw new NotFoundException("Post not found",null, "NOT_FOUND_POST");
        }

        const comment =  await this.commentRepo.createDocument( {   postId: new Types.ObjectId(postId),createdBy: new Types.ObjectId(createdBy) , content});
return comment;
    };
    getComment = async (commentId: Types.ObjectId) => {

        const comment = await this.commentRepo.findDocumentById(commentId);

        if (!comment) {
            throw new NotFoundException("Comment not found",null, "NOT_FOUND_COMMENT");
        }

        return comment;
    };

 
updateComment = async (
    commentId: Types.ObjectId,
    userId: Types.ObjectId,
    data: { content: string }
) => {

    const comment = await this.commentRepo.findDocumentById(commentId);

    if (!comment) {
        throw new NotFoundException("Comment not found", null, "NOT_FOUND_COMMENT");
    }

    if (comment.createdBy.toString() !== userId.toString()) {
throw new BadRequestException("Not allowed", null, "FORBIDDEN");
    }

    const updatedComment = await this.commentRepo.updateDocument(
        commentId,
        { $set: data }
    );

    return updatedComment;
};


    getPostComments = async (postId: Types.ObjectId) => {

       
        const comments = await this.commentRepo.findDocuments({postId: postId });
  return comments;
    };

deleteComment = async (  commentId: Types.ObjectId, userId: Types.ObjectId) => {

    const comment = await this.commentRepo.findDocumentById(commentId);

    if (!comment) {
        throw new NotFoundException("Comment not found", null, "NOT_FOUND_COMMENT");
    }

    if (comment.createdBy.toString() !== userId.toString()) {
        throw new BadRequestException("Not allowed", null, "FORBIDDEN");
    }

    return await this.commentRepo.deleteDocument(commentId.toString());
};
  

}

export default new CommentService();