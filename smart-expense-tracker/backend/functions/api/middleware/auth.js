const { auth, isMockMode } = require('../firebase/admin');

module.exports = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (isMockMode) {
    // In Mock Mode, we assign a default mock user context automatically
    req.user = {
      uid: "mock-user-id",
      email: "alex@example.com",
      displayName: "Alex Premium"
    };
    return next();
  }

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: Authorization header is required' });
  }

  const token = authHeader.split('Bearer ')[1];

  try {
    const decodedToken = await auth.verifyIdToken(token);
    req.user = decodedToken;
    next();
  } catch (error) {
    console.error('Error verifying Firebase ID token:', error);
    return res.status(401).json({ error: 'Unauthorized: Invalid authentication token' });
  }
};
