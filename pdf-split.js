const fsPro = require("fs/promises");
const { PDFDocument } = require("pdf-lib");

splitPdf();

async function splitPdf() {
  const sourceFile1 = "./input/nce1-guide.pdf";
  const breakIndex1 = [
    6, 9, 14, 19, 24, 29, 34, 39, 44, 49, 54, 60, 65, 70, 77, 82, 88, 93, 98, 103, 108, 113, 117, 122, 127, 132, 138,
    143, 148, 153, 158, 164, 169, 175, 180, 185, 190, 195, 200, 205, 209, 214, 219, 224, 230, 235, 240, 245, 250, 255,
    260, 265, 270, 275, 280, 285, 290, 296, 302, 307, 311, 317, 321, 326, 332, 338, 343, 349, 354, 359, 364, 369, 374,
  ];
  const sourceFile2 = "./input/nce2-guide.pdf";
  const breakIndex2 = [
    6, 12, 19, 25, 30, 37, 44, 50, 56, 63, 68, 73, 78, 84, 89, 94, 98, 104, 110, 116, 122, 127, 132, 138, 143, 148, 154,
    160, 165, 169, 174, 180, 186, 192, 197, 202, 207, 213, 218, 223, 229, 234, 239, 245, 250, 254, 260, 265, 270, 277,
    283, 289, 294, 300, 305, 310, 316, 323, 330, 336, 341, 346, 352, 358, 363, 369, 374, 380, 387, 392, 400, 405, 409,
    412, 418, 422, 426, 431, 436, 440, 444, 448, 452, 456, 460, 464, 468, 472, 476, 481, 485, 489, 494, 498, 502, 505,
    508,
  ];
  const transform2 = -1;

  const sourceFile3 = "./input/nce3-guide.pdf";
  const breakIndex3 = [
    1, 16, 31, 43, 55, 66, 75, 87, 97, 109, 119, 132, 146, 157, 170, 179, 187, 199, 206, 215, 228, 240, 251, 262, 274,
    284, 297, 310, 321, 332, 343, 354, 363, 376, 387, 397, 408, 420, 428, 440, 448, 458, 469, 476, 483, 492, 502, 511,
    521, 530, 539, 547, 556, 567, 575, 584, 594, 603, 611, 621, 629,
  ];
  const transform3 = 9;

  const sourceFile = "./input/nce4-guide.pdf";
  const breakIndex = [
    1, 12, 25, 37, 49, 64, 77, 89, 100, 116, 126, 137, 150, 162, 170, 180, 191, 202, 214, 225, 241, 253, 262, 274, 285,
    297, 307, 318, 332, 343, 353, 365, 378, 391, 402, 412, 422, 432, 441, 452, 460, 470, 479, 489, 500, 511, 522, 537,
    544,
  ];
  const transform = 7;

  const existingPdfBytes = await fsPro.readFile(sourceFile);
  //console.log("existingPdfBytes", existingPdfBytes);
  const pdfDoc = await PDFDocument.load(existingPdfBytes);
  readMetadata(pdfDoc);
  for (i = 1; i < breakIndex.length; i++) {
    const start = breakIndex[i - 1];
    const end = breakIndex[i];
    //console.log("length", end - start, " from ", start);
    const indices = [...Array(end - start).keys()].map((_value, index) => index + start + transform);
    console.log(indices, " name: ", i);
    const fileName = "./output/nce4/" + i + ".pdf";
    createPdf(pdfDoc, indices, fileName);
  }
}

function readMetadata(pdfDoc) {
  console.log("Title:", pdfDoc.getTitle());
  console.log("Author:", pdfDoc.getAuthor());
  console.log("Subject:", pdfDoc.getSubject());
  console.log("Creator:", pdfDoc.getCreator());
  console.log("Keywords:", pdfDoc.getKeywords());
  console.log("Producer:", pdfDoc.getProducer());
  //console.log("Creation Date:", pdfDoc.getCreationDate());
  console.log("Modification Date:", pdfDoc.getModificationDate());
}

async function createPdf(srcDoc, indices, fileName) {
  const pdfDoc = await PDFDocument.create();
  const pages = await pdfDoc.copyPages(srcDoc, [...indices]);
  console.log(fileName);
  pages.forEach((page) => {
    pdfDoc.addPage(page);
  });
  const pdfBytes = await pdfDoc.save();
  //console.log(pdfBytes);
  console.log("creating", fileName);
  await fsPro.writeFile(fileName, pdfBytes);
}
