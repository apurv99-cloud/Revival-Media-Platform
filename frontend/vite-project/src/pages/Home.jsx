import { useState } from "react";
import API from "../api/axios";

const Home = () => {
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    if (!file) return;

    // 1️⃣ Get pre-signed URL
    const { data } = await API.post("/video/generate-upload-url", {
      fileName: file.name,
      fileType: file.type,
    });

    // 2️⃣ Upload to S3
    await fetch(data.url, {
      method: "PUT",
      headers: { "Content-Type": file.type },
      body: file,
    });

    // 3️⃣ Save URL in DB
    const cleanUrl = data.url.split("?")[0];

    await API.post("/video/save-video", {
      url: cleanUrl,
    });

    alert("Upload successful");
  };

  return (
    <div>
      <h2>Upload Video</h2>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
};

export default Home;