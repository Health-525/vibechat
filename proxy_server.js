
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 7860;

// API配置
const API_CONFIG = {
    dashscope: {
        url: process.env.DASHSCOPE_API_URL || 'https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation',
        key: process.env.DASHSCOPE_API_KEY
    },
    minimax: {
        ttsUrl: process.env.MINIMAX_TTS_API_URL || 'https://api.minimax.chat/v1/text_to_speech',
        uploadUrl: process.env.MINIMAX_UPLOAD_API_URL || 'https://api.minimaxi.com/v1/files/upload',
        voiceCloneUrl: process.env.MINIMAX_VOICE_CLONE_API_URL || 'https://api.minimaxi.com/v1/voice_clone',
        key: process.env.MINIMAX_API_KEY,
        groupId: process.env.MINIMAX_GROUP_ID
    }
};

// Configure multer for file uploads
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 50 * 1024 * 1024 // 50MB limit
    }
});

app.use(cors());
app.use(express.json());

// Serve static files
app.use(express.static(path.join(__dirname)));

// Qwen Proxy
app.post('/api/proxy/qwen', async (req, res) => {
    try {
        // Dynamic import for ESM axios
        const axios = (await import('axios')).default;

        const response = await axios.post(
            API_CONFIG.dashscope.url,
            req.body,
            {
                headers: {
                    'Authorization': req.headers['authorization'],
                    'Content-Type': 'application/json'
                }
            }
        );
        res.json(response.data);
    } catch (error) {
        console.error('Qwen Error:', error.message);
        res.status(error.response?.status || 500).json(error.response?.data || { error: error.message });
    }
});

// Minimax Proxy
app.post('/api/proxy/minimax', async (req, res) => {
    try {
        const axios = (await import('axios')).default;

        const isUrlMode = req.body.output_format === 'url';

        const response = await axios.post(
            `${API_CONFIG.minimax.ttsUrl}?GroupId=${req.query.GroupId}`,
            req.body,
            {
                headers: {
                    'Authorization': req.headers['authorization'],
                    'Content-Type': 'application/json'
                },
                responseType: isUrlMode ? 'json' : 'arraybuffer'
            }
        );

        if (isUrlMode) {
            res.json(response.data);
        } else {
            res.contentType('audio/mpeg');
            res.send(response.data);
        }
    } catch (error) {
        console.error('Minimax Error:', error.message);
        const errData = error.response?.data ?
            (Buffer.isBuffer(error.response.data) ? error.response.data.toString() : JSON.stringify(error.response.data))
            : error.message;
        res.status(error.response?.status || 500).send(errData);
    }
});

// MiniMax File Upload API (第一步：上传音频获取 file_id)
app.post('/api/proxy/minimax/upload', upload.single('file'), async (req, res) => {
    try {
        const axios = (await import('axios')).default;
        const FormData = (await import('form-data')).default;

        if (!req.file) {
            return res.status(400).json({ error: 'No file provided' });
        }

        console.log('Uploading file:', req.file.originalname);
        console.log('File size:', req.file.size, 'bytes');

        // Create FormData for the upload
        const formData = new FormData();
        formData.append('file', req.file.buffer, {
            filename: req.file.originalname,
            contentType: req.file.mimetype
        });
        formData.append('purpose', 'voice_clone');

        const response = await axios.post(
            `${API_CONFIG.minimax.uploadUrl}?GroupId=${req.query.GroupId}`,
            formData,
            {
                headers: {
                    'Authorization': req.headers['authorization'],
                    ...formData.getHeaders()
                },
                timeout: 60000
            }
        );

        console.log('File upload response:', response.data);
        res.json(response.data);

    } catch (error) {
        console.error('File Upload Error:', error.message);
        if (error.response) {
            console.error('Response data:', error.response.data);
            console.error('Response status:', error.response.status);
        }
        res.status(error.response?.status || 500).json(
            error.response?.data || { error: error.message }
        );
    }
});

// MiniMax Voice Clone API (第二步：使用 file_id 创建克隆声音)
app.post('/api/proxy/minimax/voice_clone', async (req, res) => {
    try {
        const axios = (await import('axios')).default;

        const { file_id, voice_id, text } = req.body;

        if (!file_id || !voice_id) {
            return res.status(400).json({
                error: 'Missing required parameters: file_id and voice_id are required'
            });
        }

        console.log('Creating voice clone with file_id:', file_id);
        console.log('Custom voice_id:', voice_id);

        const response = await axios.post(
            `${API_CONFIG.minimax.voiceCloneUrl}?GroupId=${req.query.GroupId}`,
            {
                file_id: file_id,
                voice_id: voice_id,
                text: text || '你好，这是声音克隆测试。',
                model: 'speech-2.6-hd',
                speed: 1.0
            },
            {
                headers: {
                    'Authorization': req.headers['authorization'],
                    'Content-Type': 'application/json'
                },
                timeout: 60000
            }
        );

        console.log('Voice clone response:', response.data);
        res.json(response.data);

    } catch (error) {
        console.error('Voice Clone Error:', error.message);
        if (error.response) {
            console.error('Response data:', error.response.data);
            console.error('Response status:', error.response.status);
        }
        res.status(error.response?.status || 500).json(
            error.response?.data || { error: error.message }
        );
    }
});

app.listen(PORT, () => {
    console.log(`Proxy Server running at http://localhost:${PORT}/index.html`);
});
