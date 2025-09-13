import express from "express";
import { authMiddleware } from "../middleware/auth";
import { upload } from "../middleware/upload";
import {
  motilalOswalSyncController,
  uploadPortfolioCSVController,
} from "../controllers/TransactionController";

const transactionRouter = express.Router();

transactionRouter.use(authMiddleware);

transactionRouter.post(
  "/upload-csv",
  upload.single("file"),
  uploadPortfolioCSVController
);
transactionRouter.post("/motilal-oswal", motilalOswalSyncController);
export default transactionRouter;
