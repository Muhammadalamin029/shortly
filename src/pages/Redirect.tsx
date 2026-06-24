import React, { useEffect } from "react";
import toast from "react-hot-toast";
import { useParams, useNavigate } from "react-router-dom";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../config/firebase";

const Redirect: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOriginalUrl = async () => {
      try {
        const snapshot = await getDocs(
          query(collection(db, "links"), where("shortId", "==", id))
        );
        if (snapshot.empty) {
          throw new Error("Short link not found");
        }
        const { destination } = snapshot.docs[0].data();
        window.location.href = destination;
      } catch (error) {
        toast.error("Invalid URL");
        console.error("Error fetching the original URL", error);
        navigate("/");
      }
    };

    fetchOriginalUrl();
  }, [id, navigate]);

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Redirecting...</h1>
        <p className="text-gray-600">
          Please wait while we redirect you to the original URL.
        </p>
      </div>
    </div>
  );
};

export default Redirect;
