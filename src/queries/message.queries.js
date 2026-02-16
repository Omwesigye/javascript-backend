import {pool} from '../config/db.js';

// Send a message
export const sendMessageQuery = (content, sender_id, receiver_id) => {
  return pool.query(
    `INSERT INTO messages (content, sender_id, receiver_id)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [content, sender_id, receiver_id]
  );
};

// Get conversation between a user and an admin
export const getConversationQuery = (user_id, admin_id) => {
  return pool.query(
    `SELECT m.id, m.content, m.is_read, m.created_at,
            su.name AS sender_name, ru.name AS receiver_name
     FROM messages m
     JOIN users su ON m.sender_id = su.id
     JOIN users ru ON m.receiver_id = ru.id
     WHERE (m.sender_id = $1 AND m.receiver_id = $2)
        OR (m.sender_id = $2 AND m.receiver_id = $1)
     ORDER BY m.created_at ASC`,
    [user_id, admin_id]
  );
};

// Mark a message as read
export const markMessageReadQuery = (message_id) => {
  return pool.query(
    `UPDATE messages SET is_read = TRUE WHERE id = $1 RETURNING *`,
    [message_id]
  );
};
