export default function handler(req, res) {
  res.status(200).json({ 
    status: 'ok', 
    message: 'StudyMate AI server running',
    timestamp: new Date().toISOString()
  });
}
