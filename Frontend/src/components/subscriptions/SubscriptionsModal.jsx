import { Link } from "react-router-dom";
import styles from "./SubscriptionsModal.module.css";

const getUserId = (user) => user._id || user.userId || user.id || "";

function SubscriptionsModal({
  title,
  users,
  isLoading,
  isActionLoading = false,
  error,
  showUnfollowButton = false,
  onUnfollowUser,
  onClose,
}) {
  return (
    <div className={styles.overlay} role="dialog" aria-modal="true">
      <button
        className={styles.backdrop}
        type="button"
        aria-label="Close subscriptions modal"
        onClick={onClose}
      />

      <section className={styles.modal}>
        <header className={styles.header}>
          <h2>{title}</h2>
          <button className={styles.closeButton} type="button" onClick={onClose}>
            x
          </button>
        </header>

        <div className={styles.body}>
          {isLoading && <p className={styles.stateText}>Loading...</p>}

          {!isLoading && error && <p className={styles.errorText}>{error}</p>}

          {!isLoading && !error && users.length === 0 && (
            <p className={styles.stateText}>No users found.</p>
          )}

          {!isLoading && !error && users.length > 0 && (
            <ul className={styles.usersList}>
              {users.map((user) => {
                const userId = getUserId(user);
                const avatar = user.avatar || "/icons/ICH_avatar.png";

                return (
                  <li className={styles.userRow} key={userId || user.username}>
                    <Link
                      className={styles.userLink}
                      to={`/users/${userId}`}
                      onClick={onClose}
                    >
                      <img src={avatar} alt="" />
                      <span>
                        <strong>{user.username}</strong>
                        {user.fullName && <small>{user.fullName}</small>}
                      </span>
                    </Link>
                    {showUnfollowButton && userId && (
                      <button
                        className={styles.unfollowButton}
                        type="button"
                        disabled={isActionLoading}
                        onClick={() => onUnfollowUser?.(userId)}
                      >
                        Unfollow
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}

export default SubscriptionsModal;