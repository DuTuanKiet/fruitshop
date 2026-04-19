const QRCode = require("qrcode")

const formatPrice = (price) => {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND"
  }).format(price || 0)
}

exports.invoiceTemplate = async (order) => {

  const frontendUrl = process.env.FRONTEND_URL || "http://localhost:5173"
  const orderLink = `${frontendUrl}/order/${order._id}`

  // ✅ tạo QR
  const qrCode = await QRCode.toDataURL(orderLink)

  const itemsHtml = (order.items || []).map(item => `
    <tr>
      <td style="padding:12px 8px;border-bottom:1px solid #eee">
        <strong>${item.name || item.productName}</strong><br/>
        <span style="color:#777;font-size:12px">
          ${formatPrice(item.price)}
        </span>
      </td>

      <td style="text-align:center;border-bottom:1px solid #eee">
        ${item.quantity}
      </td>

      <td style="text-align:right;border-bottom:1px solid #eee">
        ${formatPrice(item.price * item.quantity)}
      </td>
    </tr>
  `).join('')

  const subtotal = (order.items || []).reduce(
    (sum, i) => sum + (i.price || 0) * (i.quantity || 0), 0
  )

  const total =
    subtotal +
    (order.shippingFee || 0) -
    (order.discount || 0)

  return `
  <html>
  <head>
    <meta charset="UTF-8" />
    <style>
      body {
        font-family: Arial, sans-serif;
        background: #f4f6f8;
        padding: 20px;
      }

      .container {
        max-width: 800px;
        margin: auto;
        background: #fff;
        border-radius: 12px;
        overflow: hidden;
        border: 1px solid #e5e7eb;
      }

      .header {
        background: linear-gradient(135deg,#6bbf8f,#2e7d32);
        color: white;
        padding: 20px;
        text-align: center;
      }

      .content {
        padding: 25px;
      }

      .box {
        background: #f6fbf8;
        padding: 15px;
        border-radius: 10px;
        margin-top: 15px;
        font-size: 14px;
      }

      table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 15px;
      }

      th {
        text-align: left;
        padding: 10px;
        background: #f1f5f9;
        font-size: 13px;
      }

      td {
        padding: 10px;
        font-size: 14px;
      }

      .total-box {
        margin-top: 20px;
        background: #f6fbf8;
        padding: 15px;
        border-radius: 10px;
      }

      .row {
        display: flex;
        justify-content: space-between;
        margin-bottom: 6px;
      }

      .total {
        font-weight: bold;
        color: #2e7d32;
        font-size: 18px;
      }

      .qr {
        text-align: center;
        margin-top: 10px;
      }

      .qr img {
        width: 100px;
      }

      .footer {
        text-align: center;
        font-size: 12px;
        color: #777;
        padding: 15px;
        background: #f9fafb;
      }
    </style>
  </head>

  <body>
    <div class="container">

      <!-- HEADER -->
      <div class="header">
        <h2>🧾 HÓA ĐƠN ĐƠN HÀNG</h2>
        <p>FruitShop Premium</p>
      </div>

      <div class="content">

        <p><strong>Mã đơn:</strong> #${order._id}</p>
        <p><strong>Ngày:</strong> ${new Date().toLocaleString("vi-VN")}</p>

        <!-- QR -->
        <div class="qr">
          <img src="${qrCode}" />
          <p style="font-size:12px;color:#666">Quét để xem đơn hàng</p>
        </div>

        <!-- CUSTOMER -->
        <div class="box">
          <p><strong>${order.customerInfo?.fullName || ""}</strong></p>
          <p>${order.customerInfo?.phone || ""}</p>
          <p>${order.customerInfo?.email || ""}</p>
        </div>

        <!-- PRODUCTS -->
        <h3 style="margin-top:25px">📦 Sản phẩm</h3>

        <table>
          <thead>
            <tr>
              <th>Sản phẩm</th>
              <th style="text-align:center">SL</th>
              <th style="text-align:right">Thành tiền</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
        </table>

        <!-- TOTAL -->
        <div class="total-box">
          <div class="row">
            <span>Tạm tính</span>
            <span>${formatPrice(subtotal)}</span>
          </div>

          <div class="row">
            <span>Phí ship</span>
            <span>${formatPrice(order.shippingFee || 0)}</span>
          </div>

          <div class="row" style="color:#e53935">
            <span>Giảm giá</span>
            <span>- ${formatPrice(order.discount || 0)}</span>
          </div>

          <hr/>

          <div class="row total">
            <span>Tổng thanh toán</span>
            <span>${formatPrice(total)}</span>
          </div>
        </div>

        <!-- LINK -->
        <p style="margin-top:15px;font-size:12px">
          Link đơn hàng: ${orderLink}
        </p>

      </div>

      <div class="footer">
        © 2026 FruitShop • Cảm ơn bạn 💚
      </div>

    </div>
  </body>
  </html>
  `
}