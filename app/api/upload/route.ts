import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import { v4 as uuidv4 } from "uuid";
import PDFParser from "pdf2json";
import path from "path";

export async function POST(req: NextRequest) {
  const formData: FormData = await req.formData();
  const uploadedFiles = formData.getAll("filepond");
  let fileName = "";
  let parsedText = "";

  if (uploadedFiles && uploadedFiles.length > 0) {
    const uploadedFile = uploadedFiles[1];

    if (uploadedFile instanceof File) {
      fileName = uuidv4();
      const tempDir = path.join("/tmp");
      const tempFilePath = path.join(tempDir, `${fileName}.pdf`);

      await fs.mkdir(tempDir, { recursive: true });

      const arrayBuffer = await uploadedFile.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);
      await fs.writeFile(tempFilePath, uint8Array);

      parsedText = await new Promise<string>((resolve, reject) => {
        const pdfParser = new (PDFParser as any)(null, 1);

        pdfParser.on("pdfParser_dataError", (errData: any) => {
          console.error(errData.parserError);
          reject(errData.parserError);
        });

        pdfParser.on("pdfParser_dataReady", () => {
          resolve((pdfParser as any).getRawTextContent());
        });

        pdfParser.loadPDF(tempFilePath);
      });
    } else {
      console.log("Uploaded file is not in the expected format.");
    }
  } else {
    console.log("No files found.");
  }

  return new NextResponse(parsedText, {
    headers: {
      "Content-Type": "text/plain",
      FileName: fileName,
    },
  });
}
