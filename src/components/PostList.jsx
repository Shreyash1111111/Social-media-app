import{useContext} from "react";
import Post from "./Post";
import {PostList as PostListData} from "../store/post-list-store";
// because of naming clash postlistdata

const PostList = () => {
  const {postList} = useContext(PostListData);
return(
<>
{postList.map((post)  =>(
<Post key={post.id} post ={post} />
))}

</>
);

};
export default PostList;