const formatPrice = (price) => {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND"
  }).format(price || 0)
}

const baseTemplate = (content) => `
  <div style="margin:0;padding:0;background:#eef7f1;font-family:Arial,Helvetica,sans-serif">
    
    <div style="max-width:640px;margin:20px auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #dcefe3">
      
      <!-- HEADER -->
      <div style="background:linear-gradient(135deg,#6bbf8f,#2e7d32);padding:20px;text-align:center;color:#fff">
        <h1 style="margin:0;font-size:22px">🌿 FruitShop</h1>
        <p style="margin:5px 0 0;font-size:13px;opacity:0.9">
          Fresh • Clean • Luxury Experience
        </p>
      </div>

      <!-- CONTENT -->
      <div style="padding:24px">
        ${content}
      </div>

      <!-- FOOTER -->
      <div style="background:#f4fbf7;padding:15px;text-align:center;font-size:12px;color:#666">
        © 2026 FruitShop • Premium Fruit Store
      </div>

    </div>

  </div>
`

/* ================= REGISTER ================= */
const registerSuccessTemplate = (user) => baseTemplate(`
  <h2 style="color:#2e7d32;margin-bottom:10px">
    👋 Chào mừng ${user.name}
  </h2>

  <p style="color:#555">
    Tài khoản của bạn đã được tạo thành công.
  </p>

  <div style="background:#f6fbf8;padding:15px;border-radius:10px;margin-top:15px">
    <p><strong>Họ tên:</strong> ${user.name}</p>
    <p><strong>Email:</strong> ${user.email}</p>
    <p><strong>Ngày tạo:</strong> ${new Date().toLocaleString("vi-VN")}</p>
  </div>

  <a href="#" style="
    display:inline-block;
    margin-top:20px;
    padding:12px 24px;
    background:#2e7d32;
    color:#fff;
    text-decoration:none;
    border-radius:8px;
    font-weight:bold">
    Bắt đầu mua sắm
  </a>
`)

/* ================= LOGIN ================= */
const loginSuccessTemplate = (user) => baseTemplate(`
  <h2 style="color:#2e7d32">
    Xin chào ${user.name}
  </h2>

  <p>Bạn vừa đăng nhập thành công.</p>

  <div style="background:#f6fbf8;padding:15px;border-radius:10px;margin-top:15px">
    <p><strong>Email:</strong> ${user.email}</p>
    <p><strong>Thời gian:</strong> ${new Date().toLocaleString("vi-VN")}</p>
    <p><strong>IP:</strong> ${user.ip || "Không xác định"}</p>
  </div>

  <p style="color:#888;font-size:13px;margin-top:10px">
    Nếu không phải bạn, hãy đổi mật khẩu ngay.
  </p>

  <a href="#" style="
    display:inline-block;
    margin-top:20px;
    padding:12px 24px;
    background:#6bbf8f;
    color:#fff;
    text-decoration:none;
    border-radius:8px;
    font-weight:bold">
    Quản lý tài khoản
  </a>
`)

/* ================= ORDER ================= */
const orderSuccessTemplate = (order) => {

  const frontendUrl = process.env.FRONTEND_URL || "http://localhost:5173"

  const orderLink = `${process.env.FRONTEND_URL}/order/${order._id}`;

  const items = (order.items || []).map(i => `
    <tr>
      <td style="padding:10px 0">
        <strong>${i.name}</strong><br/>
        <span style="color:#777;font-size:13px">
          SL: ${i.quantity}
        </span>
      </td>
      <td align="right">
        ${formatPrice(i.price * i.quantity)}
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

  return baseTemplate(`

    <h2 style="color:#2e7d32">
      🎉 Đặt hàng thành công
    </h2>

    <p>
      Mã đơn: <strong>#${order._id}</strong>
    </p>

    <!-- STATUS -->
    <div style="
      margin:15px 0;
      padding:10px;
      background:#e8f5e9;
      border-radius:8px;
      color:#2e7d32;
      font-weight:bold">
      Trạng thái: ${order.status || "Đang xử lý"}
    </div>

    <!-- CUSTOMER -->
    <div style="margin-top:20px">
      <h3 style="margin-bottom:10px">👤 Thông tin khách hàng</h3>

      <div style="background:#f6fbf8;padding:15px;border-radius:10px;font-size:14px">
        <p><strong>Họ tên:</strong> ${order.customerInfo?.fullName || ""}</p>
        <p><strong>SĐT:</strong> ${order.customerInfo?.phone || ""}</p>
        <p><strong>Email:</strong> ${order.customerInfo?.email || ""}</p>
        <p>
          <strong>Địa chỉ:</strong><br/>
          ${order.customerInfo?.addressDetail || ""},
          ${order.customerInfo?.ward || ""},
          ${order.customerInfo?.district || ""},
          ${order.customerInfo?.province || ""}
        </p>
        <p><strong>Ghi chú:</strong> ${order.customerInfo?.note || "Không có"}</p>
      </div>
    </div>

    <!-- PRODUCTS -->
    <div style="margin-top:25px">
      <h3>Sản phẩm</h3>

      <table width="100%" style="border-collapse:collapse;margin-top:10px">
        ${items}
      </table>
    </div>

    <!-- PAYMENT -->
    <div style="margin-top:25px">
      <h3>Thanh toán</h3>

      <div style="background:#f6fbf8;padding:15px;border-radius:10px;font-size:14px">

        <div style="display:flex;justify-content:space-between">
          <span>Tạm tính</span>
          <span>${formatPrice(subtotal)}</span>
        </div>

        <div style="display:flex;justify-content:space-between">
          <span>Phí vận chuyển</span>
          <span>${formatPrice(order.shippingFee || 0)}</span>
        </div>

        <div style="display:flex;justify-content:space-between;color:#e53935">
          <span>Giảm giá</span>
          <span>- ${formatPrice(order.discount || 0)}</span>
        </div>

        <hr style="margin:10px 0"/>

        <div style="display:flex;justify-content:space-between;font-weight:bold;color:#2e7d32">
          <span>Tổng cộng</span>
          <span>${formatPrice(total)}</span>
        </div>

      </div>
    </div>

    <!-- PAYMENT METHOD -->
    <div style="margin-top:20px">
      <strong>Phương thức thanh toán:</strong><br/>
      ${order.paymentMethod || "COD"}
    </div>

    <!-- 🔥 BUTTON -->
    <a href="${orderLink}" target="_blank" style="
      display:inline-block;
      margin-top:25px;
      padding:12px 24px;
      background:#2e7d32;
      color:#fff;
      text-decoration:none;
      border-radius:8px;
      font-weight:bold">
      🔍 Xem chi tiết đơn hàng
    </a>

    <!-- fallback -->
    <p style="font-size:12px;color:#888;margin-top:10px">
      Nếu nút không hoạt động, copy link này:<br/>
      ${orderLink}
    </p>

  `)
};

module.exports = {
  registerSuccessTemplate,
  loginSuccessTemplate,
  orderSuccessTemplate
}