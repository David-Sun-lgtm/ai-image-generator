const express = require('express');
const cors = require('cors');
const axios = require('axios');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.SILICONFLOW_API_KEY;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// 硅基流动API基础URL
const SILICONFLOW_BASE_URL = 'https://api.siliconflow.cn/v1';

// 检查API Key是否配置
if (!API_KEY) {
  console.error('错误：未配置硅基流动API Key！');
  console.error('请复制 .env.example 为 .env 并填入你的API Key');
  process.exit(1);
}

// 获取可用模型列表
app.get('/api/models', async (req, res) => {
  try {
    const response = await axios.get(`${SILICONFLOW_BASE_URL}/models`, {
      headers: {
        'Authorization': `Bearer ${API_KEY}`
      }
    });
    
    // 只返回图像生成模型
    const imageModels = response.data.data.filter(model => 
      model.id.includes('stable-diffusion') || 
      model.id.includes('flux') ||
      model.id.includes('sdxl') ||
      model.id.toLowerCase().includes('image')
    );
    
    res.json({ success: true, models: imageModels });
  } catch (error) {
    console.error('获取模型列表失败:', error.response?.data || error.message);
    res.status(500).json({ 
      success: false, 
      message: '获取模型列表失败',
      error: error.response?.data?.error?.message || error.message
    });
  }
});

// 生成图片API
app.post('/api/generate', async (req, res) => {
  try {
    const { prompt, model, negative_prompt, width, height, steps, guidance_scale } = req.body;
    
    if (!prompt) {
      return res.status(400).json({ success: false, message: '请输入图片描述' });
    }

    // 构建请求体
    const requestBody = {
      model: model || 'stabilityai/stable-diffusion-xl-base-1.0',
      prompt: prompt,
      negative_prompt: negative_prompt || '',
      width: width || 1024,
      height: height || 1024,
      steps: steps || 30,
      guidance_scale: guidance_scale || 7.5,
      response_format: 'url'
    };

    console.log('生成图片请求:', { prompt, model: requestBody.model });

    const response = await axios.post(
      `${SILICONFLOW_BASE_URL}/images/generations`,
      requestBody,
      {
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Content-Type': 'application/json'
        },
        timeout: 120000 // 2分钟超时
      }
    );

    console.log('图片生成成功');
    res.json({ 
      success: true, 
      data: response.data,
      imageUrl: response.data.images?.[0]?.url || response.data.data?.[0]?.url
    });
  } catch (error) {
    console.error('图片生成失败:', error.response?.data || error.message);
    res.status(500).json({ 
      success: false, 
      message: '图片生成失败',
      error: error.response?.data?.error?.message || error.message
    });
  }
});

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 启动服务器
app.listen(PORT, () => {
  console.log('========================================');
  console.log('🎨 AI图片生成网站已启动！');
  console.log('========================================');
  console.log(`📍 本地访问: http://localhost:${PORT}`);
  console.log(`📍 网络访问: http://0.0.0.0:${PORT}`);
  console.log('========================================');
  console.log('使用说明：');
  console.log('1. 确保已配置硅基流动API Key');
  console.log('2. 在浏览器中打开上述地址');
  console.log('3. 开始生成图片吧！');
  console.log('========================================');
});
