const puppeteer = require("puppeteer");
const { invoiceTemplate } = require("../templates/invoiceTemplate");

exports.generateInvoicePDF = async (order) => {
  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });

  try {
    const page = await browser.newPage();

    // ✅ BẮT BUỘC await
    const html = await invoiceTemplate(order);

    await page.setContent(html, {
      waitUntil: ["load", "domcontentloaded", "networkidle0"]
    });

    await page.emulateMediaType("screen");

    await page.evaluate(() => new Promise(res => setTimeout(res, 300)));

    const buffer = await page.pdf({
      format: "A4",
      printBackground: true
    });

    console.log("PDF BUFFER:", Buffer.isBuffer(buffer), buffer.length);

    return buffer;

  } catch (err) {
    console.error("[PDF ERROR]", err);
    throw err;
  } finally {
    await browser.close();
  }
};