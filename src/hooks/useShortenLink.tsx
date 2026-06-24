import { useState } from "react";
import { collection, addDoc, getDocs, query, where } from "firebase/firestore";
import { auth, db } from "../config/firebase";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";

const SHORT_ID_CHARS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

const generateShortId = (length = 7) => {
  let id = "";
  for (let i = 0; i < length; i++) {
    id += SHORT_ID_CHARS[Math.floor(Math.random() * SHORT_ID_CHARS.length)];
  }
  return id;
};

const generateUniqueShortId = async () => {
  for (let attempt = 0; attempt < 5; attempt++) {
    const candidate = generateShortId();
    const existing = await getDocs(
      query(collection(db, "links"), where("shortId", "==", candidate))
    );
    if (existing.empty) return candidate;
  }
  throw new Error("Could not generate a unique short link, please try again.");
};

const useShortenLink = () => {
  const [link, setLink] = useState("");
  const [error, setError] = useState(false);
  const [modal, setModal] = useState(false);
  const [shortening, setShortening] = useState(false);

  const client = useQueryClient();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLink(e.target.value);
  };

  const handleModal = () => {
    setModal(!modal);
  };

  const shortenUrl = async () => {
    if (auth.currentUser === null) {
      handleModal();
      return;
    }
    if (link === "") {
      setError(true);
      toast.error("Please enter a URL");
      return;
    }

    setError(false);
    setShortening(true);
    try {
      const shortId = await generateUniqueShortId();
      const firebaseMessage = {
        created_by: auth.currentUser.uid,
        destination: link,
        shortId,
      };

      await toast.promise(addDoc(collection(db, "links"), firebaseMessage), {
        loading: "Creating link...",
        success: "Link created!",
        error: "An error occurred",
      });
    } catch (error) {
      console.error(error);
    } finally {
      setShortening(false);
      client.invalidateQueries({
        queryKey: ["userLinks"],
      });
    }
  };

  return {
    link,
    handleInputChange,
    shortenUrl,
    error,
    modal,
    handleModal,
    shortening,
  };
};

export default useShortenLink;
