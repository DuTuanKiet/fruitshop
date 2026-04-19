  const orderService = require('../services/orderService');
  const { sendMail } = require('../utils/mailer');
  const { orderSuccessTemplate } = require('../templates/emailTemplates');
  const { generateInvoicePDF } = require('../services/invoiceService');

  /* ============ USER ============ */
exports.createOrder = async (req, res) => {
  try {
    const order = await orderService.createOrder(req.user.id, req.body);

    // trả response trước (UX tốt)
    res.status(201).json({
      message: "Đặt hàng thành công",
      order
    });

    // xử lý email async phía sau
    const userEmail = order.customerInfo?.email || req.user.email;

    if (!userEmail) return;

    try {
      const pdfBuffer = await generateInvoicePDF(order);

console.log("BUFFER CHECK:",
  Buffer.isBuffer(pdfBuffer),
  pdfBuffer?.length,
  pdfBuffer?.constructor?.name
);

// 🔥 FORCE SAFE (chống mọi bug)
const safeBuffer = Buffer.isBuffer(pdfBuffer)
  ? pdfBuffer
  : Buffer.from(pdfBuffer);

await sendMail({
  to: userEmail,
  subject: '🎉 Xác nhận đơn hàng thành công',
  html: orderSuccessTemplate(order),
  attachments: [
    {
      filename: `invoice-${order._id}.pdf`,
      content: safeBuffer,
    },
  ],
});

      console.log('[Invoice] Sent OK');

    } catch (err) {
      console.error('[SendMail Error]', err.message);
    }

  } catch (err) {
    if (err.message === "CartEmpty") {
      return res.status(400).json({ error: "Giỏ hàng trống" });
    }
    return res.status(500).json({ error: "Lỗi khi tạo đơn hàng" });
  }
};

exports.buyNow = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId, quantity = 1, customerInfo } = req.body;

    const order = await orderService.createBuyNowOrder(
      userId,
      productId,
      quantity,
      customerInfo
    );

    res.status(201).json({
      message: 'Mua ngay thành công',
      order
    });

    const userEmail = order.customerInfo?.email || req.user.email;
    if (!userEmail) return;

    try {
      const pdfBuffer = await generateInvoicePDF(order);

      await sendMail({
        to: userEmail,
        subject: '🎉 Xác nhận mua hàng thành công',
        html: orderSuccessTemplate(order),
        attachments: [
          {
            filename: `invoice-${order._id}.pdf`,
            content: pdfBuffer,
            type: 'application/pdf',
            disposition: 'attachment',
          },
        ],
      });

      console.log('[Invoice] Sent OK');

    } catch (err) {
      console.error('[SendMail Error]', err.message);
    }

  } catch (err) {
    if (err.message === 'ProductNotFound') {
      return res.status(404).json({ error: 'Không tìm thấy sản phẩm' });
    }
    return res.status(500).json({ error: 'Lỗi khi mua ngay' });
  }
};

// Lấy đơn hàng của user
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await orderService.getOrdersByUser(req.user.id);
    res.status(200).json(orders);
  } catch {
    res.status(500).json({ error: 'Lỗi khi lấy danh sách đơn hàng' });
  }
};

/* ============ ADMIN / USER ============ */

// Lấy tất cả đơn hàng
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await orderService.getAllOrders();
    res.json({
      orders,
      totalPages: 1
    });
  } catch {
    res.status(500).json({
      error: "Lỗi khi lấy tất cả đơn hàng"
    });
  }
};

// Lấy đơn hàng theo id
exports.getOrderById = async (req, res) => {
  try {
    const order = await orderService.getOrderById(req.params.id);

    // check quyền
    if (
      order.userId._id.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        error: "Không có quyền xem đơn hàng này"
      });
    }

    res.status(200).json(order);

  } catch (err) {
    if (err.message === "OrderNotFound") {
      return res.status(404).json({
        error: "Không tìm thấy đơn hàng"
      });
    }

    res.status(500).json({
      error: "Lỗi khi lấy đơn hàng"
    });
  }
};

// Cập nhật trạng thái đơn
exports.updateOrderStatus = async (req, res) => {
  try {
    const order = await orderService.updateStatus(req.params.id, req.body.status);
    res.status(200).json(order);
  } catch (err) {
    if (err.message === 'OrderNotFound') {
      res.status(404).json({ error: 'Không tìm thấy đơn hàng' });
    } else {
      res.status(500).json({ error: 'Lỗi khi cập nhật trạng thái' });
    }
  }
};