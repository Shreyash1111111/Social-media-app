import{ createContext,useReducer} from "react";

export const PostList =createContext({
   // post ke andar kya kya hoga 
postList: [],
  addPost: () =>{},
  deletePost: () =>{},
});


const postListReducer = (currPostList, action)=>{
let newPostList = currPostList;
if(action.type === "DELETE_POST"){
  newPostList = currPostList.filter(
    (post) => post.id!== action.payload.postId
  );
  // hr wo post jiski id match nhi hoti use rkh lena chaiye 
} else if(action.type === "ADD_POST"){
  newPostList=[action.payload, ...currPostList];
}
 return newPostList;
};

const PostListProvider = ({children})=>{
  // here we use usereducer for state because of post (because bahut saare post hone wale hai )
  const [postList,dispatchPostList] = useReducer(postListReducer,
    DEFAULT_POST_LIST
  );
   const addPost =(userId, postTitle,postBody,reactions,tags) =>{
   dispatchPostList({
    type:'ADD_POST',
    payload: {
id: Date.now(),
  title: postTitle,   
  body: postBody,     
  reactions: reactions, //likes
  userId: userId,
  tags: tags,
    }
   })
   };

  const deletePost =(postId) =>{
    dispatchPostList ({   //action
      type:"DELETE_POST",
      payload: {
        postId,
      },
    });
    
  };

// below are objects
   return <PostList.Provider value ={{
     postList, //structure
     addPost,//functions
     deletePost}}>
{children}
  </PostList.Provider>
};
//actual post ka content kya kya hoga post me and use in post folder
const DEFAULT_POST_LIST =[{
  id: '1',
  title: 'Going to Delhi',   
  body: 'hi friends , I am going to delhi for my vacations . hope to enjoy a lot',     
  reactions: 2, //likes
  userId: 'user-9',
  tags: ['vacation', 'Delhi','Enjoying']
},

{
id: '2',
  title: 'Pass go gya bhai',   
  body: '4 saal ke masti ke baad bhi pass.Hard to believe.',     
  reactions: 15, //likes
  userId: 'user-12',
  tags: ['Graduating', 'Unbelievable'],
},
];

export default PostListProvider;