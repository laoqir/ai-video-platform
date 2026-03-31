import React from 'react'
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import { Layout, Menu } from 'antd'
import { VideoCameraOutlined, UploadOutlined, SettingOutlined } from '@ant-design/icons'
import Create from './pages/Create'
import Publish from './pages/Publish'
import Settings from './pages/Settings'

const { Sider, Content } = Layout

function AppMenu() {
  const location = useLocation()
  return (
    <Menu
      theme="dark" mode="inline"
      selectedKeys={[location.pathname]}
      items={[
        { key: '/', icon: <VideoCameraOutlined />, label: <Link to="/">创作</Link> },
        { key: '/publish', icon: <UploadOutlined />, label: <Link to="/publish">发布</Link> },
        { key: '/settings', icon: <SettingOutlined />, label: <Link to="/settings">设置</Link> },
      ]}
    />
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout style={{ minHeight: '100vh' }}>
        <Sider width={180}>
          <div style={{ color: '#fff', fontWeight: 700, fontSize: 16, padding: '20px 24px' }}>AI视频平台</div>
          <AppMenu />
        </Sider>
        <Layout>
          <Content style={{ background: '#f5f5f5' }}>
            <Routes>
              <Route path="/" element={<Create />} />
              <Route path="/publish" element={<Publish />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </Content>
        </Layout>
      </Layout>
    </BrowserRouter>
  )
}
