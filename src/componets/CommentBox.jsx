import { useEffect, useState } from "react";
import axios from "axios";

export default function CommentModal({ isOpen, onClose, postId }) {

    if (!isOpen) return null; // don't render if closed

    const [comments, setComments] = useState([]);
    const [commentText, setCommentText] = useState(""); 

    const [error, setError] = useState("");

    //Fetch comments
  useEffect(() => {
    const fetchComments = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/comment/getCommentByPostId/${postId}`, {
          withCredentials: true,
        });
        setComments(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load comments");
      }
    };

    fetchComments();
  }, [postId]);

    //Submit comment
  const handleSubmit = async (e) => {
  e.preventDefault();
  if (!commentText.trim()) return;

  try {
    const res = await axios.post(
      "http://localhost:5000/comment/createComment",
      { postId, commentText },
      { withCredentials: true }
    );

    setComments([res.data, ...comments]); // prepend new comment
    setCommentText(""); // clear input
  } catch (err) {
    console.error(err);
    setError(err.response?.data?.message || "Failed to add comment");
  }
};


    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white p-6 rounded-lg w-full max-w-md relative shadow-lg">
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
                >
                    ✕
                </button>

                <h3 className="text-lg font-semibold mb-4">Comments</h3>
                

                {/* Comments list */}
        <div className="space-y-1 max-h-60 overflow-y-auto">
          {comments.length > 0 ? (
            comments.map((c) => (
              <div
                key={c.id}
                className="p-2 rounded-lg "
              >
                <p className="bg-gray-300 p-1 rounded-tl-lg rounded-tr-lg rounded-br-lg w-fit text-sm text-gray-800">{c.commentText}</p>
                <span className="text-xs text-gray-500">
                  by {c.User?.name || "You"}
                </span>
              </div>
            ))
          ) : (
            <p className="text-gray-500">No comments yet.</p>
          )}
        </div>

                {/* Input box */}
                <form onSubmit={handleSubmit} className="flex space-x-2 mb-4">
                    <input
                        type="text"
                        placeholder="Write a comment..."
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        className="flex-1 border p-2 rounded-lg"
                    />
                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-4 rounded-lg hover:bg-blue-700"
                    >
                        Post
                    </button>
                </form>

                {error && <p className="text-red-500 mb-2">{error}</p>}
            </div>
        </div>
    );
}
