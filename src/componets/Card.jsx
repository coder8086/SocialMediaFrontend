import { useState } from "react";
import { FaHeart, FaRegHeart, FaComment, FaShareAlt } from "react-icons/fa";
import CommentModal from "./CommentBox";


export default function Card({title, image, description,likes,isliked,numComments,share,post_id,postBy}) {
  const [liked, setLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);

const saveLike = async (p_id) => {
  const res = await fetch(`http://localhost:5000/post/${p_id}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include"   // 👈 this sends cookies
  });

  const data = await res.json();
  return data;
};


  return (
    <div className="w-full bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">

      <div className="ml-5 flex items-center space-x-2">
  <img
    src="/assets/accountLogo.jpg"
    alt="img"
    className="mb-2 rounded-full border border-gray-300 shadow-sm w-7 h-7"
  />
  <span className="h-7">{postBy}</span>
</div>

      {/* Image */}
     
      <img src={image} alt={title} className="w-full h-95 object-cover" />

      {/* Content */}
      <div className="p-4">
        <h2 className="text-xl font-bold text-gray-800">{title}</h2>
        <p className="text-gray-600 mt-2">{description}</p>

        {/* Buttons */}
        <div className="flex justify-between items-center mt-4">
          {/* Like */}
          <button
            onClick={() => {setLiked(!liked); saveLike(post_id);}}
            className="flex items-center space-x-2 text-red-500 hover:scale-110 transition"
          >
            {liked || isliked ? <FaHeart /> : <FaRegHeart />}
             <span>{liked? likes + 1 : likes }</span>
            <span>{liked ||isliked ? "Liked" : "Likes"}</span>
           
          </button>

          {/* Comment */}
          <button 
          onClick={() => setShowComments(true)}
          className="flex items-center space-x-2 text-gray-600 hover:text-blue-500 transition">
            <FaComment />
            <span> {numComments} Comment  </span>
          </button>

          {/* Comment modal */}
      <CommentModal
        isOpen={showComments}
        onClose={() => setShowComments(false)}
        postId={post_id}
      />

          {/* Share */}
          <button className="flex items-center space-x-2 text-gray-600 hover:text-green-500 transition">
            <FaShareAlt />
            <span>{share} Share</span>
          </button>
        </div>
      </div>
    </div>
  );
}
