import React, { useRef, useState } from 'react';
import styles from '../../styles/login.module.css';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';

const Verification: React.FC = () => {
  const [code, setCode] = useState<string[]>(Array(6).fill(''));
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);
  const navigate = useNavigate();
  const location = useLocation();
  const { userId } = location.state || {};

  const handleChange = (value: string, index: number) => {
    if (!/^\d?$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const passTemp = code.join('');
    if (passTemp.length < 6 || code.includes('')) {
      alert('Vui lòng nhập đủ 6 số!');
      return;
    }

    try {
      const res = await axios.post('http://localhost:8080/spring/verify', {
        userId: userId,
        passTemp: passTemp,
      });

      if (res.data) {
        alert('Xác minh thành công!');
        navigate('/login');
      } else {
        alert('Mã không hợp lệ!');
      }
    } catch (err) {
      alert('Có lỗi xảy ra khi xác minh.');
    }
  };

  return (
    <div className={styles["auth-container"]}>
      <div className={styles.background}></div>
      <div className={styles.content}>
        <h2>Xác thực tài khoản</h2>
        <form className={styles["auth-form"]} onSubmit={handleSubmit}>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            {code.map((digit, idx) => (
              <input
                key={idx}
                type="text"
                maxLength={1}
                value={digit}
                ref={(el) => { inputsRef.current[idx] = el }}
                onChange={(e) => handleChange(e.target.value, idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                style={{
                  width: '40px',
                  height: '40px',
                  fontSize: '24px',
                  textAlign: 'center',
                  border: '1px solid #ccc',
                  borderRadius: '6px',
                }}
              />
            ))}
          </div>
          <button type="submit" style={{ marginTop: '20px' }}>
            Xác nhận
          </button>
        </form>
        <p>
          Không nhận được mã? <a href="/resend">Gửi lại</a>
        </p>
      </div>
    </div>
  );
};

export default Verification;
