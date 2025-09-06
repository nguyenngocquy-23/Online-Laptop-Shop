import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/Store";
import styles from "../../styles/invoiceDetail.module.css";
import { formatVND } from "../../utils/formatPrice";
import { FaAngleLeft, FaX } from "react-icons/fa6";
import Swal from "sweetalert2";
import { API_URLS } from "../../env";

const InvoiceDetail = () => {
  const { id } = useParams();
  const invoices = useSelector((state: RootState) => state.data.invoices);
  const invoice = invoices.find((i) => i.id === parseInt(id || "null"));
  const navigate = useNavigate();

  if (!invoice) return <p>Đang tải đơn hàng...</p>;

  const handleCancelInvoice = (id: number) => {
    Swal.fire({
      title: "Xác nhận hủy đơn hàng",
      text: "Bạn có chắc chắn muốn hủy đơn hàng này?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Đồng ý",
      cancelButtonText: "Hủy",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const response = await axios.post(API_URLS.CANCEL_INVOICE, {
          invoiceId: id,
        });
        if (response.data) {
          Swal.fire({
            title: "Thành công",
            text: "Hủy đơn hàng thành công",
            icon: "success",
            position: "top-end",
            toast: true,
            timer: 3000,
            timerProgressBar: true,
            showCancelButton: false,
            showConfirmButton: false,
          });
          navigate("/profile");
        }
      }
    });
  };

  return (
    <div className={styles.container}>
      <button className={styles.backBtn} onClick={() => navigate(-1)}>
        <FaAngleLeft />
      </button>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          width: "100%",
          marginBottom: "20px",
        }}
      >
        <h2 className={styles.title}>Chi tiết đơn hàng #{invoice.id}</h2>
        {invoice.status == 1 ? (
          <button
            className={styles.cancelBtn}
            onClick={() => handleCancelInvoice(invoice.id)}
          >
            Hủy đơn hàng
          </button>
        ) : (
          ""
        )}
      </div>

      <div className={styles.section}>
        <p>
          <span className={styles.label}>Họ tên:</span>{" "}
          <span className={styles.value}>{invoice.fullName}</span>
        </p>
        <p>
          <span className={styles.label}>Địa chỉ:</span>{" "}
          <span className={styles.value}>{invoice.address}</span>
        </p>
        <p>
          <span className={styles.label}>Email:</span>{" "}
          <span className={styles.value}>{invoice.email}</span>
        </p>
        <p>
          <span className={styles.label}>Điện thoại:</span>{" "}
          <span className={styles.value}>{invoice.phoneNumber}</span>
        </p>
        <p>
          <span className={styles.label}>Phương thức thanh toán:</span>{" "}
          <span className={styles.value}>{invoice.paymentMethod}</span>
        </p>
        <p>
          <span className={styles.label}>Ghi chú:</span>{" "}
          <span className={styles.value}>{invoice.note || "Không có"}</span>
        </p>
        <p>
          <span className={styles.label}>Phí vận chuyển:</span>{" "}
          <span className={styles.value}>{formatVND(invoice.shippingFee)}</span>
        </p>
        <p>
          <span className={styles.label}>Tổng đơn giá:</span>{" "}
          <span className={styles.value}>{formatVND(invoice.totalPrice)}</span>
        </p>
        <p>
          <span className={styles.label}>Ngày tạo:</span>{" "}
          <span className={styles.value}>
            {new Date(invoice.createdAt).toLocaleDateString("vi-VN")}
          </span>
        </p>
      </div>

      <hr className={styles.divider} />

      <h3 className={styles.title}>Sản phẩm</h3>
      <div className={styles.productList}>
        {invoice.invoiceItems.length > 0 ? (
          invoice.invoiceItems.map((item: any) => (
            <div
              key={item.id}
              className={styles.productItem}
              onClick={() => navigate(`/product/${item.product.id}`)}
            >
              <img src={item.product.image} alt="" />
              <div className={styles.info}>
                <p>
                  <span className={styles.label}>Sản phẩm:</span>{" "}
                  <span className={styles.value}>{item.product?.name}</span>
                </p>
                <p>
                  <span className={styles.label}>Số lượng:</span>{" "}
                  <span className={styles.value}>{item.quantity}</span>
                </p>
                <p>
                  <span className={styles.label}>Giá:</span>{" "}
                  <span className={styles.value}>{formatVND(item.price)}</span>
                </p>
              </div>
            </div>
          ))
        ) : (
          <p className={styles.noProduct}>Không có sản phẩm nào.</p>
        )}
      </div>
    </div>
  );
};

export default InvoiceDetail;
