import { useEffect, useState } from "react";

function Toast({ message, onClose, duration = 2500 }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const showTimer = setTimeout(() => setVisible(true), 10);

    const hideTimer = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 300);
    }, duration);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [duration, onClose]);

  return (
    <div className={`toast ${visible ? "toast--visible" : ""}`}>
      <span className="toast-icon">✓</span>
      {message}
    </div>
  );
}

export default Toast;
