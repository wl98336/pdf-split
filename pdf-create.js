const fs = require("fs");
const { degrees, PDFDocument, StandardFonts, rgb } = require("pdf-lib");
const fontkit = require('@pdf-lib/fontkit');

createPdf("./output/sample.pdf");
createPdfWithSubsetFont("./output/样例.pdf");
async function createPdf(fileName) {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage();
  const { width, height } = page.getSize();
  const timesRomanFont = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
  page.drawText("NCE DICT NCE DICT NCE DICT NCE DICT NCE DICT", {
    x: 10,
    y: height / 2 + 300,
    size: 50,
    font: timesRomanFont,
    color: rgb(0.95, 0.1, 0.1),
    rotate: degrees(-45),
  });

  const pdfBytes = await pdfDoc.save();
  console.log("creating", fileName);
  fs.writeFileSync(fileName, pdfBytes);
}
async function createPdfWithSubsetFont(fileName) {
  // 创建 PDF 文档
  const pdfDoc = await PDFDocument.create();

  // 加载字体文件
  const fontBuffer = fs.readFileSync("./font/noto-sans-sc/NotoSansSC-Regular.otf");
  pdfDoc.registerFontkit(fontkit);

  // 嵌入字体并生成子集
  const customFont = await pdfDoc.embedFont(fontBuffer, { subset: true });

  // 添加页面并绘制文本
  const page = pdfDoc.addPage();
    const { width, height } = page.getSize();
  page.drawText("NCE DICT样例 NCE DICT样例 NCE DICT样例 NCE DICT样例 NCE DICT样例 ", {
    x: 10,
    y: height / 2 + 300,
    size: 50,
    font: customFont,
    color: rgb(0.95, 0.1, 0.1),
    rotate: degrees(-45),
  });


  // 保存 PDF 文件
  const pdfBytes = await pdfDoc.save();
  fs.writeFileSync(fileName, pdfBytes);
}
