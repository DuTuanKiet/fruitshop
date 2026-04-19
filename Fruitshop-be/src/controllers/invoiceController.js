const orderService = require("../services/orderService");
const { generateInvoicePDF } = require("../services/invoiceService");

exports.downloadInvoice = async (req, res) => {
  try {
    const order = await orderService.getOrderById(req.params.id);

const pdf = await generateInvoicePDF(order);

console.log("BUFFER CHECK:",
  Buffer.isBuffer(pdf),
  pdf?.length
);

res.set({
  "Content-Type": "application/pdf",
  "Content-Disposition": `attachment; filename=invoice-${order._id}.pdf`
});

res.send(pdf);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Lỗi tạo PDF" });
  }
};