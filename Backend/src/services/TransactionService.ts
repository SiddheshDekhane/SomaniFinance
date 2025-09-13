import { Service } from "typedi";
import xlsx from "xlsx";
import csv from "csv-parser";
import { Readable } from "stream";
import SecurityMaster from "../models/SecurityMaster";
import Transaction from "../models/Transaction";

@Service()
export class TransactionService {
  async uploadPortfolioCSV(
    userId: string,
    file_buffer: any,
    type: ".xlsx" | ".xls" | ".csv"
  ) {
    const data: any[] = [];

    // Excel files
    if (type == ".xlsx" || type == ".xls") {
      const workbook = xlsx.read(file_buffer, { type: "buffer" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const excelData = xlsx.utils.sheet_to_json(worksheet);
      data.push(...excelData);
    }

    // CSV files
    if (type == ".csv") {
      await new Promise<void>((resolve, reject) => {
        const stream = Readable.from(file_buffer);
        stream
          .pipe(csv())
          .on("data", (row: any) => data.push(row))
          .on("end", resolve)
          .on("error", reject);
      });
    }

    if (data.length == 0) {
      return [false, "File is empty"];
    }

    let uploadResults: { processed: number; success: number; errors: any } = {
      processed: 0,
      success: 0,
      errors: [],
    };

    for (const row of data) {
      try {
        uploadResults.processed++;

        if (!row.symbol || !row.quantity || !row.price || !row.date) {
          return [
            false,
            "Missing required fields: symbol, quantity, price, date",
          ];
        }

        const [security] = await SecurityMaster.findOrCreate({
          where: { symbol: row.symbol.toUpperCase() },
          defaults: {
            symbol: row.symbol.toUpperCase(),
            name: row.name || row.symbol,
            security_type: (row.type as "STOCK" | "MF") || "STOCK",
          },
        });

        await Transaction.create({
          user_id: Number(userId),
          security_id: security.id,
          transaction_type: (row.transaction_type as "BUY" | "SELL") || "BUY",
          transaction_date: new Date(row.date),
          quantity: parseFloat(row.quantity),
          price_per_unit: parseFloat(row.price),
          total_amount: parseFloat(row.quantity) * parseFloat(row.price),
          source: "CSV_UPLOAD",
        });
        uploadResults.success++;
      } catch (error: any) {
        uploadResults.errors.push(
          `Row ${uploadResults.processed}: ${(error as Error).message}`
        );
      }
    }

    return [true, uploadResults];
  }

  async motilalOswalSync(userId: string) {
    const motilalData = await fetchMotilalOswalData(userId);

    let syncResults: {
      processed: number;
      added: number;
      updated: number;
      errors: any[];
    } = {
      processed: 0,
      added: 0,
      updated: 0,
      errors: [],
    };

    for (const holding of motilalData.holdings) {
      try {
        syncResults.processed++;
        const [security] = await SecurityMaster.findOrCreate({
          where: { symbol: holding.symbol },
          defaults: {
            symbol: holding.symbol,
            name: holding.name,
            security_type: "STOCK",
            exchange: holding.exchange || "NSE",
          },
        });

        await Transaction.create({
          user_id: Number(userId),
          security_id: security.id,
          transaction_type: "BUY",
          transaction_date: holding.purchase_date,
          quantity: holding.quantity,
          price_per_unit: holding.avg_price,
          total_amount: holding.quantity * holding.avg_price,
          source: "MOTILAL_API",
        });
        syncResults.added++;
      } catch (error) {
        syncResults.errors.push(
          `Error processing ${holding.symbol}: ${(error as Error).message}`
        );
      }
    }

    return [true, syncResults];
  }
}

async function fetchMotilalOswalData(userId: string): Promise<any> {
  // Placeholder for actual API integration
  return {
    holdings: [
      {
        symbol: "RELIANCE",
        name: "Reliance Industries Ltd",
        quantity: 100,
        avg_price: 2500.5,
        purchase_date: "2024-01-15",
        exchange: "NSE",
      },
    ],
  };
}
