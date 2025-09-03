import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../componets/Navbar";
import Card from "../componets/Card";
import FloatingAddButton from "../componets/floatButton";
import OverlayForm from "../componets/MakePostForm";

const LandingPage = () => {
  const [posts, setPosts] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/post/fetchposts", {
          withCredentials: true, // 👈 send cookies
        });

        setPosts(res.data); // store posts in state
        console.log(res.data);
      } catch (err) {
        console.error("Error fetching posts:", err);
      }
    };

    fetchPosts();
  }, []);




  return (
    <div>
      <Navbar />

       <OverlayForm
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      
      />
      <div className="mt-17 flex md:justify-center">
        <div className="w-120 md:flex md:flex-col md:gap-9">
          {posts.length > 0 ? (
            posts.slice(0, 50).map((post) => (
              <Card
                key={post.id}
                title={post.title}
                image={post.image ? `http://localhost:5000${post.image}` : "https://via.placeholder.com/300"}
                description={post.content}
                likes={post.likeCount}
                isliked={post.likedByUser}
                numComments={post.commentCount}
                post_id={post.id}
                postBy={post.User.name}
              />
            ))
          ) : (
            <p className="text-center col-span-full text-gray-600">No posts available</p>
          )}
        </div>
      </div>

      <FloatingAddButton onClick={() => setIsOpen(true)} />


    </div>
  );
};

export default LandingPage;
