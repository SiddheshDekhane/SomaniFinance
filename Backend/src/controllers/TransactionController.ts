import { Request, Response } from "express";
import { transactionService } from "../services";
import path from "path";

export const uploadPortfolioCSVController = async (
  req: Request,
  res: Response
) => {
  try {
    const file = req.file;
    if (!req.file || !req.file.buffer) {
      return res
        .status(401)
        .send({ status: "error", message: "No file uploaded" });
    }
    const ext = path.extname(req.file.originalname).toLowerCase();

    if (ext !== ".xlsx" && ext !== ".xls" && ext !== ".csv") {
      return res
        .status(401)
        .send({ status: "error", message: "Invalid file format" });
    }

    const [status, data] = await transactionService.uploadPortfolioCSV(
      req.userId,
      file?.buffer,
      ext
    );
    if (!status) {
      return res.status(401).send({ status: "error", message: data });
    }
    return res.status(200).send({ status: "ok", data });
  } catch (error) {
    return res.status(503).send({ status: "error", message: "server error" });
  }
};

export const motilalOswalSyncController = async (
  req: Request,
  res: Response
) => {
  try {
    const [status, data] = await transactionService.motilalOswalSync(
      req.userId
    );
    return res.status(200).send({ status: "ok", data });
  } catch (error) {
    return res.status(503).send({ status: "error", message: "server error" });
  }
};
