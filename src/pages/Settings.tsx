import React, { useState, useEffect } from 'react'
import { Card, Input, Button, Form, message, Typography, Divider } from 'antd'
import { api } from '../api/client'

const { Title } = Typography

export default function Settings() {
  const [form] = Form.useForm()
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    api.getSettings().then(data => form.setFieldsValue(data)).catch(() => {})
  }, [])

  const handleSave = async (values: object) => {
    setSaving(true)
    try {
      await api.saveSettings(values)
      message.success('保存成功')
    } catch (e: any) {
      message.error(e.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div style={{ padding: 24, maxWidth: 700, margin: '0 auto' }}>
      <Title level={3}>设置</Title>
      <Form form={form} layout="vertical" onFinish={handleSave}>
        <Card title="AI文案 (LLM)" style={{ marginBottom: 16 }}>
          <Form.Item name="llm_api_key" label="API Key"><Input.Password placeholder="sk-..." /></Form.Item>
          <Form.Item name="llm_base_url" label="Base URL"><Input placeholder="https://api.deepseek.com" /></Form.Item>
          <Form.Item name="llm_model" label="模型"><Input placeholder="deepseek-chat" /></Form.Item>
        </Card>
        <Card title="可灵 API" style={{ marginBottom: 16 }}>
          <Form.Item name="kling_ak" label="Access Key"><Input placeholder="AK" /></Form.Item>
          <Form.Item name="kling_sk" label="Secret Key"><Input.Password placeholder="SK" /></Form.Item>
        </Card>
        <Card title="即梦 API" style={{ marginBottom: 16 }}>
          <Form.Item name="jimeng_api_key" label="API Key"><Input.Password /></Form.Item>
        </Card>
        <Card title="Runway API" style={{ marginBottom: 16 }}>
          <Form.Item name="runway_api_key" label="API Key"><Input.Password /></Form.Item>
        </Card>
        <Card title="素材 API" style={{ marginBottom: 16 }}>
          <Form.Item name="pexels_api_key" label="Pexels API Key"><Input placeholder="免费注册：pexels.com/api" /></Form.Item>
        </Card>
        <Card title="代理（海外平台）" style={{ marginBottom: 16 }}>
          <Form.Item name="proxy" label="代理地址"><Input placeholder="http://127.0.0.1:7890" /></Form.Item>
        </Card>
        <Card title="Wan2.1 本地模型" style={{ marginBottom: 16 }}>
          <Form.Item name="wan21_model_path" label="模型路径"><Input placeholder="C:/models/Wan2.1" /></Form.Item>
        </Card>
        <Button type="primary" htmlType="submit" loading={saving} size="large" block>保存设置</Button>
      </Form>
    </div>
  )
}
