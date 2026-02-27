import { prisma } from "../config/db.js";
import { generateUploadURL } from "../services/s3Service.js";

export const getUploadURL = async (req, res) => {
  const { fileName, fileType } = req.body;

  const url = await generateUploadURL(fileName, fileType);

  res.json({ url });
};

export const saveVideo = async (req, res) => {
  const { url } = req.body;

  const video = await prisma.video.create({
    data: {
      url,
      userId: req.user.id,
    },
  });

  res.json(video);
};