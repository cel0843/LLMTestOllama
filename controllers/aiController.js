const axios = require('axios');

exports.chatWithLocalLLM = async (req, res) => {
    const { message } = req.body;
    const model = process.env.OLLAMA_MODEL || 'llama3:8b';

    if (!message) {
        return res.status(400).json({ success: false, message: 'Message is required' });
    }

    try {
        const response = await axios.post('http://127.0.0.1:11434/api/chat', {
            model: model,
            messages: [
                { role: 'system', content: '너는 사내 업무를 도와주는 한국어 어시스턴트야.' },
                { role: 'user', content: message }
            ],
            stream: false
        });

        if (response.data && response.data.message && response.data.message.content) {
            res.json({
                success: true,
                reply: response.data.message.content
            });
        } else {
            res.json({
                success: false,
                message: 'Invalid response from Ollama'
            });
        }

    } catch (error) {
        console.error('Error calling Ollama:', error.message);
        res.status(500).json({
            success: false,
            message: error.message || 'Internal Server Error'
        });
    }
};
