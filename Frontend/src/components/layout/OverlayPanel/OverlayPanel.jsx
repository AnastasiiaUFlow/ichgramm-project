import { useEffect } from "react";
import styles from "./OverlayPanel.module.css";

/**
 * Это пропсы компонента.
 children: любой JSX, который можно передать внутрь OverlayPanel.
 Например так:
 <OverlayPanel onClose={closePanel}>
   <SearchPanel />
 </OverlayPanel>

 onClose: функция, которую надо вызвать, когда панель закрывается
 */
function OverlayPanel({ children, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className={styles.overlay}>
      {/* элемент для клика по затемнённой области */}
      <button
        className={styles.backdrop}
        type="button"
        aria-label="Close panel"
        onClick={onClose}
      />

      {/* сама белая боковая панель */}
      <aside className={styles.panel}>
        <button
          className={styles.closeButton}
          type="button"
          aria-label="Close panel"
          onClick={onClose}
        />

        {children}
      </aside>
    </div>
  );
}

export default OverlayPanel;