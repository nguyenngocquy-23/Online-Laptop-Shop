import React from "react";
import styles from "../../styles/about.module.css";

const AboutUs: React.FC = () => {
  return (
    <section className={styles.container} id="about">
      <h2 className={styles.title}>Về chúng tôi</h2>
      <p className={styles.subtitle}>
        Chúng tôi đam mê mang đến những chiếc laptop chất lượng cao cho khách
        hàng trên toàn thế giới.
      </p>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Sứ mệnh của chúng tôi</h3>
        <p className={styles.paragraph}>
          Sứ mệnh của chúng tôi là đơn giản hóa, đảm bảo an toàn và tiết kiệm
          chi phí trong quá trình mua bán laptop. Chúng tôi tin rằng công nghệ
          có thể trao quyền cho mọi người, và ai cũng xứng đáng sở hữu một chiếc
          laptop phù hợp với nhu cầu của mình.
        </p>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Tại sao chọn chúng tôi?</h3>
        <p className={styles.paragraph}>
          Chúng tôi cung cấp những mẫu laptop được chọn lọc từ các thương hiệu
          uy tín, luôn đặt sự hài lòng của khách hàng lên hàng đầu với tốc độ
          giao hàng nhanh chóng. Nền tảng thân thiện với người dùng, đội ngũ hỗ
          trợ nhiệt tình và giá cả minh bạch, hợp lý là những điểm mạnh của
          chúng tôi.
        </p>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Đội ngũ của chúng tôi</h3>
        <p className={styles.paragraph}>
          Chúng tôi là một tập thể gồm những người yêu công nghệ, chuyên gia
          chăm sóc khách hàng và nhân sự hậu cần chuyên nghiệp, luôn cam kết
          mang đến trải nghiệm mua laptop tuyệt vời nhất cho bạn.
        </p>
      </div>
    </section>
  );
};

export default AboutUs;
