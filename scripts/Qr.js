import QRCode from "qrcode";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

const generateMenuQR = async () => {
  try {
    const menuUrl = `${process.env.FRONTEND_URL}/menu`; // URL the QR points to

    // Folder to save QR
    const dir = path.join("public", "qrcodes");
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    const fileName = "menu-qr.png";
    const filePath = path.join(dir, fileName);

    // Generate QR image as PNG
    await QRCode.toFile(filePath, menuUrl, {
      type: "png",
      width: 350,
      margin: 2,
      errorCorrectionLevel: "H",
    });

    console.log("QR generated:", filePath);
    console.log("Scan this QR to open:", menuUrl);
  } catch (err) {
    console.error(" Failed to generate QR:", err);
  }
};

generateMenuQR();
