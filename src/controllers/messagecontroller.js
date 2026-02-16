import { sendMessageQuery, getConversationQuery, markMessageReadQuery } from '../queries/message.queries.js';

// User sends message
export const sendMessage = async (req, res) => {
  const { content, admin_id } = req.body;
  const sender_id = req.user.id;

  try {
    // Insert the message
    await sendMessageQuery(content, sender_id, admin_id);

    // Fetch the full conversation between user and admin
    const conversation = await getConversationQuery(sender_id, admin_id);

    res.status(201).json({ status: 'success', conversation: conversation.rows });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
};

// Admin responds to user
export const respondMessage = async (req, res) => {
  const { content, user_id } = req.body;
  const admin_id = req.user.id;

  try {
    // Admin sends message to user
    await sendMessageQuery(content, admin_id, user_id);

    // Fetch updated conversation
    const conversation = await getConversationQuery(user_id, admin_id);

    res.status(201).json({ status: 'success', conversation: conversation.rows });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
};

// Fetch conversation (user/admin)
export const getConversation = async (req, res) => {
  const { other_id } = req.params; // user_id or admin_id
  const user_id = req.user.id;

  try {
    const conversation = await getConversationQuery(user_id, other_id);
    res.status(200).json({ status: 'success', conversation: conversation.rows });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
};
