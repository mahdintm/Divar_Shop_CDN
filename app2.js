import express from "express";
import cors from "cors";
import fileUpload from "express-fileupload";
import { router } from "./router/router.js";
const app = express();
app.use(
  fileUpload({
    createParentPath: true,
    limits: {
      fileSize: 10 * 1024 * 1024,
      files: 1,
      fields: 0,
      parts: 1,
    },
  })
);
// app.use(
//   cors({
//     // credentials: true,
//     origin: ["https://shop.agahpardazan.ir/*"],
//     methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
//     allowedHeaders:{
//       'Access-Control-Allow-Origin': '*',
//        'Access-Control-Allow-Headers': '*'
//     }
    
//   })
// );
app.use(express.static("public"));
const CORS_ORIGIN = process.env.CORS_ORIGIN || "https://shop.agahpardazan.ir";
app.use(cors({ origin: CORS_ORIGIN }));
// app.use(cors("http://localhost:3000"));
app.use(router);
const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`Server running in CDN mode on port ${PORT}`));
