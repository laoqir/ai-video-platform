import React, { useState } from 'react'
import { Card, Button, Input, Select, Switch, Space, message, Typography, Tag, Upload } from 'antd'
import { UploadOutlined } from '@ant-design/icons'
import { api } from '../api/client'

const { Title } = Typography

const PLATFORMS = [
  { key: 'douyin', label: '抖音', available: true },
  { key: 'bilibili', label: 'B站', available: false },
  { key: 'xiaohongshu', label: '小红书', available: false },
  { key: 'kuaishou', label: '快手', available: false },
  { key: 'tiktok', label: 'TikTok', available: false },
  { key: 'youtube', label: 'YouTube', available: false },
]

export default function Publish() {
  const [videoPath, setVideoPath] = useState('')
  const [title, setTitle] = useState('')
  const [tags, setTags] = useState<string[]>([])
  const [tagInput, setTagInput] = useState('')
  const [selectedPlatforms, setSelectedPlatforms] = useState(['douyin'])
  const [publishing, setPublishing] = useState(false)

  const addTag = () => {
    if (tagInput && !tags.includes(tagInput)) {
      setTags([...tags, tagInput])
      setTagInput('')
    }
  }

  const handlePublish = async () => {
    if (!videoPath) return message.warning('请选择视频文件')
    if (!title) return message.warning('请输入标题')
    if (selectedPlatforms.length === 0) return message.warning('请选择发布平台')
    setPublishing(true)
    try {
      for (const platform of selectedPlatforms) {
        if (platform === 'douyin') {
          await api.publishDouyin(videoPath, title, tags)
          message.success('抖音发布成功')
        } else {
          message.warning(`${platform} 暂未支持`)
        }
      }
    } catch (e: any) {
      message.error(e.message)
    } finally {
      setPublishing(false)
    }
  }

  return (
    <div style={{ padding: 24, maxWidth: 800, margin: '0 auto' }}>
      <Title level={3}>发布视频</Title>
      <Space direction="vertical" size={16} style={{ width: '100%' }}>
        <Card title="视频文件">
          <Input
            placeholder="视频文件路径，例如：output/video.mp4"
            value={videoPath}
            onChange={e => setVideoPath(e.target.value)}
          />
        </Card>
        <Card title="发布信息">
          <Space direction="vertical" style={{ width: '100%' }}>
            <Input placeholder="视频标题" value={title} onChange={e => setTitle(e.target.value)} />
            <Space>
              <Input
                placeholder="添加标签"
                value={tagInput}
                onChange={e => setTagInput(e.target.value)}
                onPressEnter={addTag}
                style={{ width: 200 }}
              />
              <Button onClick={addTag}>添加</Button>
            </Space>
            <div>{tags.map(t => <Tag key={t} closable onClose={() => setTags(tags.filter(x => x !== t))}>#{t}</Tag>)}</div>
          </Space>
        </Card>
        <Card title="选择平台">
          <Space wrap>
            {PLATFORMS.map(p => (
              <Button
                key={p.key}
                type={selectedPlatforms.includes(p.key) ? 'primary' : 'default'}
                disabled={!p.available}
                onClick={() => {
                  if (!p.available) return
                  setSelectedPlatforms(prev =>
                    prev.includes(p.key) ? prev.filter(x => x !== p.key) : [...prev, p.key]
                  )
                }}
              >
                {p.label}{!p.available && ' (即将支持)'}
              </Button>
            ))}
          </Space>
        </Card>
        <Button type="primary" size="large" loading={publishing} onClick={handlePublish} block>
          一键发布
        </Button>
      </Space>
    </div>
  )
}
