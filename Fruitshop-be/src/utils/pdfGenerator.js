const puppeteer = require("puppeteer");
const nodemailer = require("nodemailer");
const { invoiceTemplate } = require("../templates/invoiceTemplate");

exports.generateInvoiceAndSend = async (order) => {
  // 1️⃣ Khởi tạo Puppeteer
  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });

  try {
    const page = await browser.newPage();

    // 2️⃣ Lấy HTML từ template
    // Nếu invoiceTemplate là sync function thì không await
    const html = await invoiceTemplate(order);

    await page.setContent(html, {
      waitUntil: "networkidle0"
    });

    await page.emulateMediaType("screen");

    // Thêm delay nhẹ để chắc chắn render xong
    await page.evaluate(() => new Promise(res => setTimeout(res, 300)));

    // 3️⃣ Tạo PDF
    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true
    });

    // 4️⃣ DEBUG
    console.log("PDF BUFFER IS BUFFER?", Buffer.isBuffer(pdfBuffer)); // true
    console.log("PDF SIZE:", pdfBuffer.length);

    // 5️⃣ Gửi email với Nodemailer
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_USER, // ví dụ dukiet205@gmail.com
        pass: process.env.MAIL_PASS
      }
    });

    const mailOptions = {
      from: process.env.MAIL_USER,
      to: order.email, // vd: dukiet89@gmail.com
      subject: "[Invoice] Your Order",
      text: "Please find attached your invoice.",
      attachments: [
        {
          filename: `invoice_${order.id}.pdf`,
          content: pdfBuffer, // Buffer trực tiếp
          contentType: "application/pdf"
        }
      ]
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ Mail sent to: ${order.email}`);

    return true;

  } finally {
    await browser.close();
  }
};