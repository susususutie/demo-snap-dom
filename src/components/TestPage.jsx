import {
  UserOutlined, AntDesignOutlined, SettingOutlined,
  EditOutlined, EllipsisOutlined, MailOutlined, CalendarOutlined,
  AppstoreOutlined, LinkOutlined, PlusOutlined, UploadOutlined,
  StarOutlined, HeartOutlined, ShareAltOutlined, DownloadOutlined,
  HomeOutlined, UserAddOutlined, SearchOutlined, BellOutlined,
  QuestionCircleOutlined, ExclamationCircleOutlined, CheckCircleOutlined,
  CloseCircleOutlined, InfoCircleOutlined, ArrowRightOutlined,
  ArrowLeftOutlined, UpOutlined, DownOutlined, MenuOutlined,
  MoreOutlined, DeleteOutlined, EyeOutlined, EyeInvisibleOutlined,
  LockOutlined, MobileOutlined, PhoneOutlined, GlobalOutlined,
  EnvironmentOutlined, BankOutlined, CreditCardOutlined, GiftOutlined,
  ShoppingCartOutlined, ShoppingOutlined, TagOutlined, TagsOutlined,
  BookOutlined, ReadOutlined, FileOutlined, FileTextOutlined,
  FolderOutlined, FolderOpenOutlined, PictureOutlined, VideoCameraOutlined,
  SoundOutlined, MailFilled, AppstoreFilled, SettingFilled,
  LikeOutlined, ClockCircleOutlined, BarsOutlined
} from '@ant-design/icons'
import {
  Button, Card, Table, Tag, Space, Progress, Badge, Timeline,
  Collapse, Tabs, Statistic, Row, Col, Avatar, List, Tooltip,
  Popover, Modal, Drawer, Menu, Breadcrumb, Pagination, Steps,
  Calendar, DatePicker, Input, Select, Checkbox, Radio, Slider,
  Switch, TimePicker, Upload, Rate, Transfer, Tree, Form,
  Alert, Result, Empty, Skeleton, Spin, Divider, Typography, Layout,
  Affix, Anchor, BackTop, ConfigProvider, FloatButton,
  Image, Segmented, Tour, Watermark,
  QRCode, Flex, Grid, theme, InputNumber, TreeSelect, ColorPicker,
  Dropdown
} from 'antd'
import { createStyles } from 'antd-style'
import { useEffect, useRef, useState } from 'react'

import styles from './TestPage.module.css'
import './TestPage.css'

const { Title, Text, Paragraph, Link: TypographyLink } = Typography
const { Header, Content, Sider, Footer } = Layout
const { useToken } = theme
const { RangePicker } = DatePicker

// antd-style: 创建样式
const useStyles = createStyles(({ token, css }) => ({
  container: css`
    padding: 24px;
    background: ${token.colorBgContainer};
    border-radius: ${token.borderRadius}px;
    border: 1px solid ${token.colorBorder};
  `,
  title: css`
    color: ${token.colorPrimary};
    font-size: 20px;
    font-weight: 600;
    margin-bottom: 16px;
  `,
  button: css`
    background: linear-gradient(135deg, ${token.colorPrimary}, ${token.colorInfo});
    color: white;
    border: none;
    padding: 12px 24px;
    border-radius: ${token.borderRadius}px;
    cursor: pointer;
    transition: all 0.3s;
    &:hover {
      opacity: 0.9;
      transform: translateY(-2px);
    }
  `,
  card: css`
    background: ${token.colorBgElevated};
    border-radius: ${token.borderRadius * 2}px;
    padding: 20px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    border: 1px solid ${token.colorBorderSecondary};
  `,
  grid: css`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 16px;
  `,
  item: css`
    padding: 16px;
    background: ${token.colorBgContainer};
    border-radius: ${token.borderRadius}px;
    border: 1px solid ${token.colorBorder};
    text-align: center;
    transition: all 0.3s;
    &:hover {
      border-color: ${token.colorPrimary};
      box-shadow: 0 0 0 2px ${token.colorPrimaryBg};
    }
  `,
}))

// 自定义 Web Component 定义
class CustomCard extends HTMLElement {
  constructor() {
    super()
    const shadow = this.attachShadow({ mode: 'open' })
    shadow.innerHTML = `
      <style>
        :host {
          display: block;
          padding: 24px;
          background: linear-gradient(135deg, #49b9ad 0%, #36cfc9 100%);
          border-radius: 16px;
          color: white;
          box-shadow: 0 10px 40px rgba(0,0,0,0.1);
          font-family: system-ui, -apple-system, sans-serif;
        }
        .card-title {
          font-size: 1.5em;
          margin: 0 0 12px 0;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
          font-weight: 700;
        }
        .card-content {
          font-size: 1em;
          opacity: 0.95;
          line-height: 1.6;
        }
        ::slotted(p) {
          margin: 10px 0;
          font-style: italic;
          opacity: 0.9;
        }
        .highlight {
          background: rgba(255,255,255,0.2);
          padding: 2px 8px;
          border-radius: 4px;
          font-weight: 600;
        }
      </style>
      <div class="card-title">🧩 Shadow DOM Component</div>
      <div class="card-content">
        <div>内置样式隔离，支持 <span class="highlight">slot</span> 插槽</div>
        <slot></slot>
      </div>
    `
  }
}
if (!customElements.get('custom-card')) {
  customElements.define('custom-card', CustomCard)
}

// 内联 SVG 头像数据
const inlineAvatars = [
 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48Y2lyY2xlIGN4PSIxMDAiIGN5PSIxMDAiIHI9IjEwMCIgZmlsbD0iIzQ5YjlhZCIvPjx0ZXh0IHg9IjEwMCIgeT0iMTIwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXNpemU9IjgwIiBmaWxsPSJ3aGl0ZSI+QTwvdGV4dD48L3N2Zz4=',
 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48Y2lyY2xlIGN4PSIxMDAiIGN5PSIxMDAiIHI9IjEwMCIgZmlsbD0iIzM2Y2ZjOSIvPjx0ZXh0IHg9IjEwMCIgeT0iMTIwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXNpemU9IjgwIiBmaWxsPSJ3aGl0ZSI+QjwvdGV4dD48L3N2Zz4=',
 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48Y2lyY2xlIGN4PSIxMDAiIGN5PSIxMDAiIHI9IjEwMCIgZmlsbD0iIzEzYzJjMiIvPjx0ZXh0IHg9IjEwMCIgeT0iMTIwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXNpemU9IjgwIiBmaWxsPSJ3aGl0ZSI+QzwvdGV4dD48L3N2Zz4=',
]

// 表格数据
const tableData = [
  { key: '1', name: 'Shadow DOM', snapdom: '✅ 完全支持', modern: '✅ 支持', status: 'success' },
  { key: '2', name: 'Web Components', snapdom: '✅ 完全支持', modern: '⚠️ 部分支持', status: 'warning' },
  { key: '3', name: '伪元素 (::before/::after)', snapdom: '✅ 完全支持', modern: '❌ 不支持', status: 'error' },
  { key: '4', name: '::first-letter', snapdom: '✅ 支持', modern: '❌ 不支持', status: 'error' },
  { key: '5', name: 'CSS 阴影', snapdom: '✅ 完美渲染', modern: '⚠️ 基础支持', status: 'warning' },
  { key: '6', name: '字体内联', snapdom: '✅ 完整支持', modern: '⚠️ 有限支持', status: 'warning' },
  { key: '7', name: 'SVG 输出', snapdom: '✅ 原生支持', modern: '❌ 不支持', status: 'error' },
  { key: '8', name: '元素排除', snapdom: '✅ 支持', modern: '❌ 不支持', status: 'error' },
]

const treeData = [
  {
    title: 'Parent Node',
    key: '0-0',
    children: [
      { title: 'Child Node 1', key: '0-0-0' },
      { title: 'Child Node 2', key: '0-0-1' },
    ],
  },
  {
    title: 'Parent Node 2',
    key: '0-1',
    children: [
      { title: 'Child Node 3', key: '0-1-0' },
    ],
  },
]

// antd-style 样式组件
function AntdStyleDemo() {
  const { styles: antdStyles } = useStyles()
  const { token } = useToken()

  return (
    <div className={antdStyles.container}>
      <div className={antdStyles.title}>antd-style 演示 (CSS-in-JS)</div>
      <div className={antdStyles.grid}>
        <div className={antdStyles.item}>
          <Text>colorPrimary: {token.colorPrimary}</Text>
        </div>
        <div className={antdStyles.item}>
          <Text>borderRadius: {token.borderRadius}</Text>
        </div>
        <div className={antdStyles.item}>
          <Text>colorInfo: {token.colorInfo}</Text>
        </div>
      </div>
      <div style={{ marginTop: 16 }}>
        <button className={antdStyles.button}>antd-style Button</button>
      </div>
      <div className={antdStyles.card} style={{ marginTop: 16 }}>
        <Text>使用 token 的卡片样式</Text>
      </div>
    </div>
  )
}

// CSS Module 样式组件
function CssModuleDemo() {
  return (
    <div className={styles.grid}>
      <div className={styles.card}>
        <div className={styles.title}>CSS Module 卡片 1</div>
        <div className={styles.content}>使用局部作用域的 CSS</div>
      </div>
      <div className={styles.card}>
        <div className={styles.title}>CSS Module 卡片 2</div>
        <div className={styles.content}>避免全局命名冲突</div>
      </div>
      <div className={styles.highlight}>
        <Text strong>重点提示：</Text> CSS Module 自动处理类名
      </div>
      <button className={styles.button}>CSS Module Button</button>
    </div>
  )
}

function TestPage() {
  const canvasRef = useRef(null)
  const orbitCanvasRef = useRef(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [tourOpen, setTourOpen] = useState(false)

  useEffect(() => {
    // 静态 Canvas 绘制
    const canvas = canvasRef.current
    if (canvas) {
      const ctx = canvas.getContext('2d')
      const gradient = ctx.createLinearGradient(0, 0, 400, 200)
      gradient.addColorStop(0, '#49b9ad')
      gradient.addColorStop(0.5, '#36cfc9')
      gradient.addColorStop(1, '#13c2c2')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, 400, 200)
      
      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 28px Arial'
      ctx.fillText('Canvas Element', 110, 110)
      
      ctx.beginPath()
      ctx.arc(320, 60, 40, 0, Math.PI * 2)
      ctx.fillStyle = '#ffe58f'
      ctx.fill()
      
      ctx.beginPath()
      ctx.moveTo(40, 160)
      ctx.lineTo(100, 160)
      ctx.lineTo(70, 110)
      ctx.closePath()
      ctx.fillStyle = '#b7eb8f'
      ctx.fill()
    }

    // 静态 Canvas
    const orbitCanvas = orbitCanvasRef.current
    if (orbitCanvas) {
      const ctx = orbitCanvas.getContext('2d')
      const centerX = 100
      const centerY = 100
      const radius = 60
      const angle = Math.PI / 4
      
      ctx.fillStyle = '#f5f5f5'
      ctx.fillRect(0, 0, 200, 200)
      
      ctx.beginPath()
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
      ctx.strokeStyle = '#49b9ad'
      ctx.lineWidth = 2
      ctx.stroke()
      
      ctx.beginPath()
      ctx.arc(centerX, centerY, 15, 0, Math.PI * 2)
      ctx.fillStyle = '#49b9ad'
      ctx.fill()
      
      const x = centerX + Math.cos(angle) * radius
      const y = centerY + Math.sin(angle) * radius
      ctx.beginPath()
      ctx.arc(x, y, 10, 0, Math.PI * 2)
      ctx.fillStyle = '#ff4d4f'
      ctx.fill()
    }
  }, [])

  const columns = [
    { title: '特性', dataIndex: 'name', key: 'name', width: 200 },
    { title: 'SnapDOM', dataIndex: 'snapdom', key: 'snapdom', width: 150 },
    { title: 'modern-screenshot', dataIndex: 'modern', key: 'modern', width: 150 },
    { 
      title: '状态', 
      dataIndex: 'status', 
      key: 'status',
      render: (status) => {
        const colors = { success: 'green', warning: 'orange', error: 'red' }
        const labels = { success: '优', warning: '中', error: '差' }
        return <Tag color={colors[status]}>{labels[status]}</Tag>
      }
    },
  ]

  const tourSteps = [
    {
      title: '欢迎',
      description: '这是 antd v5 的 Tour 组件演示',
      target: () => document.querySelector('.page-header'),
    },
  ]

  return (
    <div className="test-page">
      <header className="page-header">
        <Title level={1} className="main-title">
          <span className="gradient-text">SnapDOM</span> vs <span className="gradient-text-2">modern-screenshot</span>
        </Title>
        <Paragraph className="subtitle">
          DOM 截图功能特性对比测试 - 覆盖 Shadow DOM、伪元素、CSS 阴影、SVG、Web Components 等场景
        </Paragraph>
        <Space size="large">
          <Badge count="20+" style={{ backgroundColor: '#49b9ad' }}>
            <Tag color="cyan">测试场景</Tag>
          </Badge>
          <Badge count="80+" style={{ backgroundColor: '#36cfc9' }}>
            <Tag color="blue">AntD 组件</Tag>
          </Badge>
        </Space>
      </header>

      {/* 1. 样式方案对比 */}
      <section className="test-section">
        <Title level={2}>1. 不同样式方案对比</Title>
        <Row gutter={[24, 24]}>
          <Col xs={24} lg={12}>
            <Card title="CSS Module" extra={<Tag color="blue">Local Scope</Tag>}>
              <CssModuleDemo />
            </Card>
          </Col>
          <Col xs={24} lg={12}>
            <Card title="antd-style" extra={<Tag color="cyan">CSS-in-JS</Tag>}>
              <AntdStyleDemo />
            </Card>
          </Col>
        </Row>
      </section>

      {/* 2. Ant Design 基础组件 */}
      <section className="test-section">
        <Title level={2}>2. Ant Design v5 基础组件</Title>
        
        <Row gutter={[24, 24]}>
          <Col xs={24} lg={8}>
            <Card title="Button 按钮" className="antd-card">
              <Space wrap>
                <Button type="primary">Primary</Button>
                <Button>Default</Button>
                <Button type="dashed">Dashed</Button>
                <Button type="text">Text</Button>
                <Button type="link">Link</Button>
                <Button danger>Danger</Button>
                <Button ghost>Ghost</Button>
                <Button type="primary" loading>Loading</Button>
                <Button type="primary" icon={<PlusOutlined />}>New</Button>
                <Button shape="circle" type="primary" icon={<SearchOutlined />} />
              </Space>
            </Card>
          </Col>
          
          <Col xs={24} lg={8}>
            <Card title="Icon 图标" className="antd-card">
              <Space wrap size="large">
                <HomeOutlined style={{ fontSize: 24, color: '#49b9ad' }} />
                <UserOutlined style={{ fontSize: 24, color: '#36cfc9' }} />
                <SettingOutlined style={{ fontSize: 24, color: '#13c2c2' }} />
                <BellOutlined style={{ fontSize: 24, color: '#faad14' }} />
                <MailOutlined style={{ fontSize: 24, color: '#ff4d4f' }} />
                <SearchOutlined style={{ fontSize: 24, color: '#722ed1' }} />
                <QuestionCircleOutlined style={{ fontSize: 24, color: '#1890ff' }} />
                <MoreOutlined style={{ fontSize: 24 }} />
              </Space>
              <Divider />
              <Space wrap>
                <Avatar icon={<UserOutlined />} style={{ backgroundColor: '#49b9ad' }} />
                <Avatar icon={<UserAddOutlined />} style={{ backgroundColor: '#36cfc9' }} />
                <Avatar src={inlineAvatars[0]} />
                <Avatar.Group>
                  <Avatar src={inlineAvatars[0]} />
                  <Avatar src={inlineAvatars[1]} />
                  <Avatar src={inlineAvatars[2]} />
                  <Avatar style={{ backgroundColor: '#49b9ad' }}>+3</Avatar>
                </Avatar.Group>
              </Space>
            </Card>
          </Col>
          
          <Col xs={24} lg={8}>
            <Card title="Badge 徽标" className="antd-card">
              <Space wrap size="large">
                <Badge count={5}>
                  <Avatar shape="square" icon={<UserOutlined />} />
                </Badge>
                <Badge count={0} showZero>
                  <Avatar shape="square" icon={<UserOutlined />} />
                </Badge>
                <Badge dot>
                  <MailOutlined style={{ fontSize: 32 }} />
                </Badge>
                <Badge count={<ClockCircleOutlined style={{ color: '#f5222d' }} />}>
                  <Avatar shape="square" icon={<UserOutlined />} />
                </Badge>
                <Badge status="success" text="Success" />
                <Badge status="error" text="Error" />
                <Badge status="default" text="Default" />
                <Badge status="processing" text="Processing" />
                <Badge status="warning" text="Warning" />
              </Space>
            </Card>
          </Col>
        </Row>

        <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
          <Col xs={24} lg={12}>
            <Card title="Tag 标签" className="antd-card">
              <Space wrap>
                <Tag color="magenta">magenta</Tag>
                <Tag color="red">red</Tag>
                <Tag color="volcano">volcano</Tag>
                <Tag color="orange">orange</Tag>
                <Tag color="gold">gold</Tag>
                <Tag color="lime">lime</Tag>
                <Tag color="green">green</Tag>
                <Tag color="cyan">cyan</Tag>
                <Tag color="blue">blue</Tag>
                <Tag color="geekblue">geekblue</Tag>
                <Tag color="purple">purple</Tag>
                <Tag color="#49b9ad">自定义主题色</Tag>
                <Tag closable>可关闭</Tag>
                <Tag bordered={false}>无边框</Tag>
              </Space>
            </Card>
          </Col>
          
          <Col xs={24} lg={12}>
            <Card title="Progress 进度条" className="antd-card">
              <Progress percent={70} status="active" strokeColor="#49b9ad" />
              <Progress percent={50} status="exception" />
              <Progress percent={100} />
              <Progress type="circle" percent={75} strokeColor="#49b9ad" width={80} />
              <Progress type="dashboard" percent={45} strokeColor="#36cfc9" width={80} />
            </Card>
          </Col>
        </Row>
      </section>

      {/* 3. 数据录入组件 */}
      <section className="test-section">
        <Title level={2}>3. 数据录入组件</Title>
        <Row gutter={[24, 24]}>
          <Col xs={24} lg={8}>
            <Card title="Input 输入框" className="antd-card">
              <Space direction="vertical" style={{ width: '100%' }}>
                <Input placeholder="Basic input" />
                <Input placeholder="With prefix" prefix={<UserOutlined />} />
                <Input.Password placeholder="Password" prefix={<LockOutlined />} />
                <Input.TextArea rows={3} placeholder="TextArea" />
                <Input.Search placeholder="Search" enterButton="Search" />
                <InputNumber style={{ width: '100%' }} placeholder="Number" />
              </Space>
            </Card>
          </Col>
          
          <Col xs={24} lg={8}>
            <Card title="Select 选择器" className="antd-card">
              <Space direction="vertical" style={{ width: '100%' }}>
                <Select defaultValue="option1" style={{ width: '100%' }}>
                  <Select.Option value="option1">Option 1</Select.Option>
                  <Select.Option value="option2">Option 2</Select.Option>
                  <Select.Option value="option3">Option 3</Select.Option>
                </Select>
                <Select mode="multiple" placeholder="Multiple" style={{ width: '100%' }}>
                  <Select.Option value="a">A</Select.Option>
                  <Select.Option value="b">B</Select.Option>
                  <Select.Option value="c">C</Select.Option>
                </Select>
                <Select mode="tags" placeholder="Tags" style={{ width: '100%' }} />
                <TreeSelect
                  style={{ width: '100%' }}
                  placeholder="TreeSelect"
                  treeData={[{ title: 'Node1', value: '1', children: [{ title: 'Child', value: '2' }] }]}
                />
              </Space>
            </Card>
          </Col>
          
          <Col xs={24} lg={8}>
            <Card title="其他表单组件" className="antd-card">
              <Space direction="vertical" style={{ width: '100%' }}>
                <Checkbox.Group options={['Apple', 'Pear', 'Orange']} defaultValue={['Apple']} />
                <Radio.Group defaultValue="a">
                  <Radio value="a">A</Radio>
                  <Radio value="b">B</Radio>
                </Radio.Group>
                <Switch defaultChecked />
                <Rate allowHalf defaultValue={3.5} />
                <Slider defaultValue={30} />
                <DatePicker style={{ width: '100%' }} />
                <TimePicker style={{ width: '100%' }} />
                <RangePicker style={{ width: '100%' }} />
                <ColorPicker defaultValue="#49b9ad" />
              </Space>
            </Card>
          </Col>
        </Row>
      </section>

      {/* 4. 数据展示组件 */}
      <section className="test-section">
        <Title level={2}>4. 数据展示组件</Title>
        <Row gutter={[24, 24]}>
          <Col xs={24} lg={8}>
            <Card title="Statistic 统计" className="antd-card">
              <Row gutter={16}>
                <Col span={12}>
                  <Statistic title="Active Users" value={112893} valueStyle={{ color: '#49b9ad' }} />
                </Col>
                <Col span={12}>
                  <Statistic title="Account Balance" value={112893} precision={2} prefix="$" />
                </Col>
              </Row>
              <Row gutter={16} style={{ marginTop: 16 }}>
                <Col span={12}>
                  <Statistic.Countdown title="Countdown" value={1704067200000} />
                </Col>
                <Col span={12}>
                  <Statistic title="Feedback" value={1128} prefix={<LikeOutlined />} />
                </Col>
              </Row>
            </Card>
          </Col>
          
          <Col xs={24} lg={8}>
            <Card title="Timeline 时间轴" className="antd-card">
              <Timeline 
                items={[
                  { color: '#49b9ad', children: 'Create a services 2015-09-01' },
                  { color: '#36cfc9', children: 'Solve initial network problems 2015-09-01' },
                  { dot: <ClockCircleOutlined style={{ fontSize: '16px' }} />, children: 'Technical testing 2015-09-01' },
                  { color: 'red', children: 'Network problems being solved 2015-09-01' },
                ]}
              />
            </Card>
          </Col>
          
          <Col xs={24} lg={8}>
            <Card title="Steps 步骤条" className="antd-card">
              <Steps 
                current={1} 
                direction="vertical" 
                size="small"
                items={[
                  { title: 'Finished', description: 'This is a description.' },
                  { title: 'In Progress', description: 'This is a description.' },
                  { title: 'Waiting', description: 'This is a description.' },
                ]}
              />
            </Card>
          </Col>
        </Row>

        <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
          <Col xs={24} lg={12}>
            <Card title="Table 表格" className="antd-card">
              <Table 
                dataSource={tableData} 
                columns={columns} 
                pagination={{ pageSize: 5 }}
                size="small"
                bordered
              />
            </Card>
          </Col>
          
          <Col xs={24} lg={12}>
            <Card title="Tree & List" className="antd-card">
              <Tree
                defaultExpandAll
                treeData={treeData}
              />
              <Divider />
              <List
                size="small"
                bordered
                dataSource={['Item 1', 'Item 2', 'Item 3']}
                renderItem={item => <List.Item>{item}</List.Item>}
              />
            </Card>
          </Col>
        </Row>

        <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
          <Col xs={24} lg={8}>
            <Card title="Calendar 日历" className="antd-card">
              <Calendar fullscreen={false} />
            </Card>
          </Col>
          
          <Col xs={24} lg={8}>
            <Card title="Collapse 折叠面板" className="antd-card">
              <Collapse 
                defaultActiveKey={['1']}
                items={[
                  { key: '1', label: 'This is panel header 1', children: <p>Content 1</p> },
                  { key: '2', label: 'This is panel header 2', children: <p>Content 2</p> },
                  { key: '3', label: 'This is panel header 3', children: <p>Content 3</p> },
                ]}
              />
            </Card>
          </Col>
          
          <Col xs={24} lg={8}>
            <Card title="Tabs 标签页" className="antd-card">
              <Tabs 
                defaultActiveKey="1"
                items={[
                  { key: '1', label: 'Tab 1', children: 'Content of Tab Pane 1' },
                  { key: '2', label: 'Tab 2', children: 'Content of Tab Pane 2' },
                  { key: '3', label: 'Tab 3', children: 'Content of Tab Pane 3' },
                ]}
              />
            </Card>
          </Col>
        </Row>
      </section>

      {/* 5. 反馈组件 */}
      <section className="test-section">
        <Title level={2}>5. 反馈组件</Title>
        <Row gutter={[24, 24]}>
          <Col xs={24} lg={8}>
            <Card title="Alert 警告提示" className="antd-card">
              <Alert message="Success Text" type="success" showIcon closable />
              <Alert message="Info Text" type="info" showIcon style={{ marginTop: 8 }} />
              <Alert message="Warning Text" type="warning" showIcon style={{ marginTop: 8 }} />
              <Alert 
                message="Error Text" 
                type="error" 
                showIcon 
                style={{ marginTop: 8 }}
                action={<Button size="small" danger>Detail</Button>}
              />
              <Alert
                message="Alert with description"
                description="This is a description."
                type="info"
                showIcon
                style={{ marginTop: 8 }}
              />
            </Card>
          </Col>
          
          <Col xs={24} lg={8}>
            <Card title="Modal & Drawer" className="antd-card">
              <Space wrap>
                <Button type="primary" onClick={() => setIsModalOpen(true)}>
                  Open Modal
                </Button>
                <Button onClick={() => setDrawerOpen(true)}>
                  Open Drawer
                </Button>
                <Button onClick={() => {
                  Modal.info({
                    title: 'Info',
                    content: 'Some info',
                  })
                }}>
                  Info Modal
                </Button>
                <Button onClick={() => {
                  Modal.success({ content: 'Success!' })
                }}>
                  Success
                </Button>
                <Button onClick={() => {
                  Modal.error({ content: 'Error!' })
                }} danger>
                  Error
                </Button>
              </Space>
              <Modal
                title="Modal Title"
                open={isModalOpen}
                onOk={() => setIsModalOpen(false)}
                onCancel={() => setIsModalOpen(false)}
              >
                <p>Modal content...</p>
              </Modal>
              <Drawer
                title="Drawer Title"
                placement="right"
                onClose={() => setDrawerOpen(false)}
                open={drawerOpen}
              >
                <p>Drawer content...</p>
              </Drawer>
            </Card>
          </Col>
          
          <Col xs={24} lg={8}>
            <Card title="Loading & Result" className="antd-card">
              <Space orientation="vertical">
                <Space>
                  <Spin size="small" />
                  <Spin />
                  <Spin size="large" />
                </Space>
                <Skeleton active />
                <Skeleton avatar paragraph={{ rows: 2 }} active />
                <Result
                  status="success"
                  title="Successfully!"
                  subTitle="Order number: 2017182818828182881"
                  extra={[
                    <Button type="primary" key="console">Go Console</Button>,
                    <Button key="buy">Buy Again</Button>,
                  ]}
                />
              </Space>
            </Card>
          </Col>
        </Row>
      </section>

      {/* 6. 导航组件 */}
      <section className="test-section">
        <Title level={2}>6. 导航组件</Title>
        <Row gutter={[24, 24]}>
          <Col xs={24} lg={8}>
            <Card title="Menu 菜单" className="antd-card">
              <Menu
                mode="inline"
                defaultSelectedKeys={['1']}
                items={[
                  { key: '1', icon: <MailOutlined />, label: 'Navigation One' },
                  { key: '2', icon: <AppstoreOutlined />, label: 'Navigation Two' },
                  { key: '3', icon: <SettingOutlined />, label: 'Navigation Three', children: [
                    { key: '31', label: 'Option 1' },
                    { key: '32', label: 'Option 2' },
                  ]},
                ]}
              />
            </Card>
          </Col>
          
          <Col xs={24} lg={8}>
            <Card title="Breadcrumb 面包屑" className="antd-card">
              <Breadcrumb
                items={[
                  { title: 'Home' },
                  { title: <a href="">Application Center</a> },
                  { title: <a href="">Application List</a> },
                  { title: 'An Application' },
                ]}
              />
              <Divider />
              <Breadcrumb
                items={[
                  { href: '', title: <HomeOutlined /> },
                  { href: '', title: 'Application Center' },
                  { title: 'Application' },
                ]}
              />
            </Card>
          </Col>
          
          <Col xs={24} lg={8}>
            <Card title="Pagination 分页" className="antd-card">
              <Pagination defaultCurrent={1} total={50} />
              <Pagination defaultCurrent={6} total={500} showSizeChanger />
              <Pagination simple defaultCurrent={2} total={50} />
              <Pagination size="small" total={50} showSizeChanger showQuickJumper />
            </Card>
          </Col>
        </Row>

        <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
          <Col xs={24} lg={12}>
            <Card title="Dropdown & Popover" className="antd-card">
              <Space>
                <Dropdown
                  menu={{ items: [
                    { key: '1', label: '1st item' },
                    { key: '2', label: '2nd item' },
                    { key: '3', label: '3rd item' },
                  ] }}
                >
                  <Button>Hover me</Button>
                </Dropdown>
                <Popover content={<div>Popover content</div>} title="Title">
                  <Button type="primary">Popover</Button>
                </Popover>
                <Tooltip title="prompt text">
                  <Button>Tooltip</Button>
                </Tooltip>
              </Space>
            </Card>
          </Col>
          
          <Col xs={24} lg={12}>
            <Card title="Steps 步骤条（横向）" className="antd-card">
              <Steps
                current={1}
                items={[
                  { title: 'Finished', description: 'This is a description.' },
                  { title: 'In Progress', description: 'This is a description.' },
                  { title: 'Waiting', description: 'This is a description.' },
                ]}
              />
            </Card>
          </Col>
        </Row>
      </section>

      {/* 7. 其他组件 */}
      <section className="test-section">
        <Title level={2}>7. 其他组件</Title>
        <Row gutter={[24, 24]}>
          <Col xs={24} lg={8}>
            <Card title="QRCode 二维码" className="antd-card">
              <Space wrap>
                <QRCode value="https://ant.design" />
                <QRCode value="https://ant.design" status="loading" />
                <QRCode value="https://ant.design" status="expired" />
              </Space>
            </Card>
          </Col>
          
          <Col xs={24} lg={8}>
            <Card title="Watermark 水印" className="antd-card">
              <Watermark content="Ant Design">
                <div style={{ height: 100, background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  Content with watermark
                </div>
              </Watermark>
            </Card>
          </Col>
          
          <Col xs={24} lg={8}>
            <Card title="Segmented 分段控制器" className="antd-card">
              <Segmented options={['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly']} />
              <Divider />
              <Segmented
                options={[
                  { label: 'List', value: 'List', icon: <BarsOutlined /> },
                  { label: 'Kanban', value: 'Kanban', icon: <AppstoreOutlined /> },
                ]}
              />
            </Card>
          </Col>
        </Row>

        <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
          <Col xs={24} lg={8}>
            <Card title="Image 图片" className="antd-card">
              <Image
                width={200}
                src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
                placeholder={
                  <Image.PreviewGroup>
                    <div style={{ width: 200, height: 133, background: '#f5f5f5' }} />
                  </Image.PreviewGroup>
                }
              />
            </Card>
          </Col>
          
          <Col xs={24} lg={8}>
            <Card title="Tour 漫游式引导" className="antd-card">
              <Button type="primary" onClick={() => setTourOpen(true)}>
                Begin Tour
              </Button>
              <Tour
                open={tourOpen}
                onClose={() => setTourOpen(false)}
                steps={tourSteps}
              />
            </Card>
          </Col>
          
          <Col xs={24} lg={8}>
            <Card title="FloatButton 浮动按钮" className="antd-card">
              <div style={{ height: 100, position: 'relative' }}>
                <FloatButton.Group shape="circle" style={{ right: 24 }}>
                  <FloatButton icon={<QuestionCircleOutlined />} />
                  <FloatButton />
                  <FloatButton.BackTop visibilityHeight={0} />
                </FloatButton.Group>
              </div>
            </Card>
          </Col>
        </Row>
      </section>

      {/* 8. CSS 基础特性 */}
      <section className="test-section">
        <Title level={2}>8. CSS 基础特性</Title>
        <div className="shadow-showcase">
          <div className="shadow-box basic-shadow">基础阴影</div>
          <div className="shadow-box layered-shadow">多层阴影</div>
          <div className="shadow-box glow-shadow">发光效果</div>
          <div className="shadow-box inset-shadow">内阴影</div>
          <div className="shadow-box long-shadow">长阴影</div>
          <div className="pseudo-elements">伪元素装饰</div>
          <div className="pseudo-combined">
            复杂伪元素
            <span className="badge-new">NEW</span>
          </div>
        </div>
        <Paragraph className="first-letter-demo">
          这是一段用于测试 ::first-letter 伪元素的文本。首字母应该显示特殊的样式，比如更大的字号、不同的颜色或字体装饰。
        </Paragraph>
      </section>

      {/* 9. CSS 变换与动画 */}
      <section className="test-section">
        <Title level={2}>9. CSS 变换与动画</Title>
        <div className="transform-showcase">
          <div className="transform-item rotate">旋转</div>
          <div className="transform-item scale">缩放</div>
          <div className="transform-item skew">倾斜</div>
          <div className="transform-item translate">位移</div>
          <div className="transform-item combined">组合变换</div>
          <div className="transform-item perspective">透视</div>
          <div className="transform-item flip">翻转</div>
        </div>
        <div className="animation-showcase">
          <div className="animate-item bounce">弹跳</div>
          <div className="animate-item pulse">脉冲</div>
          <div className="animate-item shake">摇晃</div>
          <div className="animate-item swing">摆动</div>
          <div className="animate-item wobble">摆动2</div>
          <div className="animate-item jello">果冻</div>
        </div>
      </section>

      {/* 10. SVG 图形 */}
      <section className="test-section">
        <Title level={2}>10. SVG 图形与效果</Title>
        <div className="svg-showcase">
          <svg className="test-svg" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="svgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#49b9ad" />
                <stop offset="100%" stopColor="#36cfc9" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            <circle cx="100" cy="100" r="80" fill="url(#svgGradient)" filter="url(#glow)" />
            <text x="100" y="110" textAnchor="middle" fill="white" fontSize="24" fontWeight="bold">SVG</text>
          </svg>
          
          <svg className="test-svg animated" viewBox="0 0 200 100">
            <rect x="10" y="10" width="180" height="80" rx="20" fill="#49b9ad" />
            <path d="M 50 50 L 80 80 L 150 30" stroke="white" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>

          <svg className="test-svg icons" viewBox="0 0 400 80">
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i} transform={`translate(${i * 80}, 0)`}>
                <circle cx="40" cy="40" r="35" fill={['#49b9ad', '#36cfc9', '#13c2c2', '#722ed1', '#1890ff'][i]} />
                <text x="40" y="48" textAnchor="middle" fill="white" fontSize="20" fontWeight="bold">{i + 1}</text>
              </g>
            ))}
          </svg>
        </div>
      </section>

      {/* 11. Web Components */}
      <section className="test-section">
        <Title level={2}>11. Web Components 与 Shadow DOM</Title>
        <div className="web-components-showcase">
          <custom-card>
            <p>这是通过 slot 插入的内容</p>
          </custom-card>
          <custom-card>
            <span>另一个自定义卡片组件</span>
          </custom-card>
          <div className="shadow-host" ref={(el) => {
            if (el && !el.shadowRoot) {
              const shadow = el.attachShadow({ mode: 'open' })
              shadow.innerHTML = `
                <style>
                  :host { 
                    display: block; 
                    padding: 24px; 
                    background: linear-gradient(135deg, #2c3e50, #34495e); 
                    border-radius: 16px; 
                    color: white;
                  }
                  .title { color: #e74c3c; font-size: 1.4em; font-weight: 700; }
                </style>
                <div class="title">🚀 程序化 Shadow DOM</div>
              `
            }
          }} />
        </div>
      </section>

      {/* 12. Canvas */}
      <section className="test-section">
        <Title level={2}>12. Canvas 元素</Title>
        <div className="canvas-showcase">
          <div className="canvas-item">
            <canvas ref={canvasRef} width={400} height={200} className="test-canvas" />
            <Text type="secondary">静态 Canvas 绘图</Text>
          </div>
          <div className="canvas-item">
            <canvas ref={orbitCanvasRef} width={200} height={200} className="test-canvas orbit" />
            <Text type="secondary">静态 Canvas 图形</Text>
          </div>
          <div className="canvas-item css-animation">
            <div className="orbit-css">
              <div className="planet"></div>
              <div className="satellite"></div>
            </div>
            <Text type="secondary">纯 CSS 轨道动画</Text>
          </div>
        </div>
      </section>

      {/* 13. 表单元素 */}
      <section className="test-section">
        <Title level={2}>13. 原生表单元素</Title>
        <div className="form-table-showcase">
          <div className="form-section">
            <Title level={4}>基础输入</Title>
            <div className="test-form">
              <input type="text" placeholder="文本输入" defaultValue="测试文本" />
              <input type="email" placeholder="邮箱输入" defaultValue="test@example.com" />
              <input type="password" placeholder="密码输入" defaultValue="password123" />
              <input type="number" placeholder="数字输入" defaultValue="42" />
              <input type="date" defaultValue="2024-01-01" />
              <input type="color" defaultValue="#49b9ad" />
            </div>
          </div>
          
          <div className="form-section">
            <Title level={4}>选择控件</Title>
            <div className="test-form">
              <select defaultValue="option2">
                <option value="option1">选项 1</option>
                <option value="option2">选项 2</option>
                <option value="option3">选项 3</option>
              </select>
              <label className="checkbox-label">
                <input type="checkbox" defaultChecked /> 复选框
              </label>
              <label className="radio-label">
                <input type="radio" name="radio" defaultChecked /> 单选按钮
              </label>
              <textarea rows="3" placeholder="文本域输入" defaultValue="这是一段多行文本内容" />
            </div>
          </div>
        </div>
      </section>

      {/* 14. 复杂布局 */}
      <section className="test-section">
        <Title level={2}>14. 复杂布局</Title>
        <div className="complex-layout">
          <div className="layer layer-1">底层 (z-index: 1)</div>
          <div className="layer layer-2">中层 (z-index: 2)</div>
          <div className="layer layer-3">顶层 (z-index: 3)</div>
          <div className="absolute-box top-left">绝对定位</div>
          <div className="absolute-box top-right">绝对定位</div>
          <div className="absolute-box bottom-left">绝对定位</div>
          <div className="absolute-box bottom-right">绝对定位</div>
          <div className="fixed-indicator">Fixed 定位</div>
        </div>
      </section>

      {/* 15. 响应式 */}
      <section className="test-section">
        <Title level={2}>15. 响应式设计</Title>
        <div className="responsive-showcase">
          <div className="responsive-item desktop">
            <div className="device-icon">🖥️</div>
            <div className="device-label">桌面端</div>
            <div className="device-size">≥1024px</div>
          </div>
          <div className="responsive-item tablet">
            <div className="device-icon">📱</div>
            <div className="device-label">平板端</div>
            <div className="device-size">768px-1023px</div>
          </div>
          <div className="responsive-item mobile">
            <div className="device-icon">📲</div>
            <div className="device-label">移动端</div>
            <div className="device-size">&lt;768px</div>
          </div>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="page-footer">
        <Paragraph>
          此页面用于全面测试 <Text strong>SnapDOM</Text> 与 <Text strong>modern-screenshot</Text> 的各项特性
        </Paragraph>
        <Paragraph type="secondary">
          Ant Design v5 + 浅色模式主题色 #49b9ad + CSS Module + antd-style
        </Paragraph>
      </footer>
    </div>
  )
}

export default TestPage
