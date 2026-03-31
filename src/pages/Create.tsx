import React, { useState, useEffect } from 'react'
import { Input, Select, Button, Card, Radio, Spin, message, Typography, Space, Tag } from 'antd'
import { api } from '../api/client'

const { TextArea } = Input
const { Title } = Typography

const MODES = [
  { value: 'stock', label: '拼素材（免费）' },
  { value: 'kling', label: '可灵AI' },
  { value: 'jimeng', label: '即梦AI' },
  { value: 'wan21', label: 'Wan2.1（需GPU）' },
  { value: 'runway', label: 'Runway（需代理）' },
]

const PLATFORMS = ['抖音', 'B站', '小红书', '快手', '视频号']
const STYLES = ['口播', '叙事', '广告', '科普']
const VOICES = [
  { value: 'zh-female', label: '中文女声' },
  { value: 'zh-male', label: '中文男声' },
  { value: 'en-female', label: '英文女声' },
  { value: 'en-male', label: '英文男声' },
]

export default function Create() {
  const [topic, setTopic] = useState('')
  const [mode, setMode] = useState('stock')
  const [platform, setPlatform] = useState('抖音')
  const [style, setStyle] = useState('口播')
  const [scripts, setScripts] = useState<string[]>([])
  const [selectedScript, setSelectedScript] = useState('')
  const [aspect, setAspect] = useState<'9:16' | '16:9'>('9:16')
  const [voice, setVoice] = useState('zh-female')
  const [generating, setGenerating] = useState(false)
  const [copywriting, setCopywriting] = useState(false)
  const [taskId, setTaskId] = useState('')
  const [videoUrl, setVideoUrl] = useState('')
  const [progress, setProgress] = useState(0)

  const handleCopywrite = async () => {
    if (!topic) return message.warning('请输入主题')
    setCopywriting(true)
    try {
      const res = await api.copywrite(topic, platform, style)
      setScripts(res.scripts || [])
      setSelectedScript(res.scripts?.[0] || '')
    } catch (e: any) {
      message.error(e.message)
    } finally {
      setCopywriting(false)
    }
  }

  const handleGenerate = async () => {
    if (!topic) return message.warning('请输入主题')
    setGenerating(true)
    setVideoUrl('')
    setProgress(0)
    try {
      const res = await api.generateVideo(topic, mode, selectedScript, aspect)
      setTaskId(res.task_id)
    } catch (e: any) {
      message.error(e.message)
      setGenerating(false)
    }
  }

  useEffect(() => {
    if (!taskId) return
    const interval = setInterval(async () => {
      const res = await api.videoStatus(taskId)
      setProgress(res.progress || 0)
      if (res.status === 'done') {
        setVideoUrl(res.url)
        setGenerating(false)
        clearInterval(interval)
        message.success('视频生成完成！')
      } else if (res.status === 'error') {
        message.error(res.error || '生成失败')
        setGenerating(false)
        clearInterval(interval)
      }
    }, 3000)
    return () => clearInterval(interval)
  }, [taskId])

  return (
    <div style={{ padding: 24, maxWidth: 900, margin: '0 auto' }}>
      <Title level={3}>创作视频</Title>
      <Space direction="vertical" size={16} style={{ width: '100%' }}>
        <Card title="基础设置">
          <Space direction="vertical" style={{ width: '100%' }}>
            <Input
              placeholder="输入视频主题，例如：如何快速学英语"
              value={topic}
              onChange={e => setTopic(e.target.value)}
              size="large"
            />
            <Space wrap>
              <span>平台：</span>
              <Select value={platform} onChange={setPlatform} style={{ width: 120 }}>
                {PLATFORMS.map(p => <Select.Option key={p} value={p}>{p}</Select.Option>)}
              </Select>
              <span>风格：</span>
              <Select value={style} onChange={setStyle} style={{ width: 120 }}>
                {STYLES.map(s => <Select.Option key={s} value={s}>{s}</Select.Option>)}
              </Select>
              <span>比例：</span>
              <Radio.Group value={aspect} onChange={e => setAspect(e.target.value)}>
                <Radio.Button value="9:16">竖屏</Radio.Button>
                <Radio.Button value="16:9">横屏</Radio.Button>
              </Radio.Group>
              <span>配音：</span>
              <Select value={voice} onChange={setVoice} style={{ width: 120 }}>
                {VOICES.map(v => <Select.Option key={v.value} value={v.value}>{v.label}</Select.Option>)}
              </Select>
            </Space>
          </Space>
        </Card>

        <Card title="文案生成" extra={<Button type="primary" loading={copywriting} onClick={handleCopywrite}>生成文案</Button>}>
          {scripts.length > 0 && (
            <Space direction="vertical" style={{ width: '100%' }}>
              {scripts.map((s, i) => (
                <Card
                  key={i} size="small"
                  style={{ cursor: 'pointer', border: selectedScript === s ? '2px solid #1677ff' : undefined }}
                  onClick={() => setSelectedScript(s)}
                >
                  <Tag color="blue">版本 {i + 1}</Tag>
                  <div style={{ marginTop: 8, whiteSpace: 'pre-wrap' }}>{s}</div>
                </Card>
              ))}
            </Space>
          )}
          <TextArea
            rows={4} placeholder="文案将在这里显示，也可以直接编辑"
            value={selectedScript}
            onChange={e => setSelectedScript(e.target.value)}
            style={{ marginTop: 12 }}
          />
        </Card>

        <Card title="视频生成">
          <Space direction="vertical" style={{ width: '100%' }}>
            <Radio.Group value={mode} onChange={e => setMode(e.target.value)}>
              {MODES.map(m => <Radio.Button key={m.value} value={m.value}>{m.label}</Radio.Button>)}
            </Radio.Group>
            <Button type="primary" size="large" loading={generating} onClick={handleGenerate} block>
              {generating ? `生成中 ${progress}%` : '开始生成视频'}
            </Button>
            {videoUrl && (
              <div>
                <video src={videoUrl} controls style={{ width: '100%', maxHeight: 480, marginTop: 12 }} />
                <Button type="link" href={videoUrl} download>下载视频</Button>
              </div>
            )}
          </Space>
        </Card>
      </Space>
    </div>
  )
}
