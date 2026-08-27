import { useState } from 'react'
import { Button, Card, Space, Tabs, Badge, Alert, Flex, Typography, Tooltip } from 'antd'
import {
  CameraOutlined,
  DownloadOutlined,
  ClearOutlined,
  DragOutlined,
  CloseOutlined,
  FullscreenOutlined,
} from '@ant-design/icons'

import { useDraggable } from '../hooks/useDraggable'
import { useScreenshot } from '../hooks/useScreenshot'
import { downloadImage } from '../utils/download'
import { formatTime } from '../utils/format'

const { Text, Title } = Typography

function ControlPanel({ targetRef }) {
  const [activeTab, setActiveTab] = useState('snapdom')
  const [isCollapsed, setIsCollapsed] = useState(false)

  const { position, isDragging, handleMouseDown } = useDraggable()
  const {
    snapdomImage,
    modernImage,
    isCapturing,
    captureTime,
    error,
    captureWithSnapDOM,
    captureWithModern,
    captureAll,
    clearImages,
  } = useScreenshot(targetRef)

  const handleCaptureWithSnapDOM = () => {
    setIsCollapsed(false)
    captureWithSnapDOM()
  }

  const handleCaptureWithModern = () => {
    setIsCollapsed(false)
    captureWithModern()
  }

  const handleCaptureAll = () => {
    setIsCollapsed(false)
    captureAll()
  }

  const tabItems = [
    {
      key: 'snapdom',
      label: (
        <span>
          SnapDOM
          {snapdomImage && <Badge status='success' style={{ marginLeft: 8 }} />}
        </span>
      ),
      children: snapdomImage ? (
        <Space direction='vertical' style={{ width: '100%' }}>
          <Flex justify='space-between' align='center'>
            <Text type='secondary'>SnapDOM Result ({formatTime(captureTime.snapdom)})</Text>
            <Button
              type='primary'
              icon={<DownloadOutlined />}
              onClick={() => downloadImage(snapdomImage, 'snapdom-capture.png')}
            >
              Download PNG
            </Button>
          </Flex>
          <img
            src={snapdomImage}
            alt='SnapDOM capture'
            style={{ maxWidth: '100%', borderRadius: 8, border: '1px solid #f0f0f0' }}
          />
        </Space>
      ) : (
        <Space direction='vertical' align='center' style={{ width: '100%', padding: 40 }}>
          <Text type='secondary'>No SnapDOM screenshot yet</Text>
          <Button type='primary' onClick={handleCaptureWithSnapDOM}>
            Capture Now
          </Button>
        </Space>
      ),
    },
    {
      key: 'modern',
      label: (
        <span>
          modern-screenshot
          {modernImage && <Badge status='success' style={{ marginLeft: 8 }} />}
        </span>
      ),
      children: modernImage ? (
        <Space direction='vertical' style={{ width: '100%' }}>
          <Flex justify='space-between' align='center'>
            <Text type='secondary'>modern-screenshot Result ({formatTime(captureTime.modern)})</Text>
            <Button
              type='primary'
              icon={<DownloadOutlined />}
              onClick={() => downloadImage(modernImage, 'modern-screenshot-capture.png')}
            >
              Download PNG
            </Button>
          </Flex>
          <img
            src={modernImage}
            alt='modern-screenshot capture'
            style={{ maxWidth: '100%', borderRadius: 8, border: '1px solid #f0f0f0' }}
          />
        </Space>
      ) : (
        <Space direction='vertical' align='center' style={{ width: '100%', padding: 40 }}>
          <Text type='secondary'>No modern-screenshot yet</Text>
          <Button type='primary' onClick={handleCaptureWithModern}>
            Capture Now
          </Button>
        </Space>
      ),
    },
    {
      key: 'compare',
      label: 'Compare',
      children: (
        <Flex gap={16} wrap='wrap'>
          <Card
            title={`SnapDOM ${captureTime.snapdom > 0 ? `(${formatTime(captureTime.snapdom)})` : ''}`}
            style={{ flex: 1, minWidth: 300 }}
            extra={
              snapdomImage && (
                <Button
                  type='link'
                  icon={<DownloadOutlined />}
                  onClick={() => downloadImage(snapdomImage, 'snapdom-capture.png')}
                >
                  Download
                </Button>
              )
            }
          >
            {snapdomImage ? (
              <img src={snapdomImage} alt='SnapDOM capture' style={{ width: '100%', borderRadius: 4 }} />
            ) : (
              <Space direction='vertical' align='center' style={{ width: '100%', padding: 20 }}>
                <Text type='secondary'>No image</Text>
                <Button onClick={handleCaptureWithSnapDOM}>Capture</Button>
              </Space>
            )}
          </Card>
          <Card
            title={`modern-screenshot ${captureTime.modern > 0 ? `(${formatTime(captureTime.modern)})` : ''}`}
            style={{ flex: 1, minWidth: 300 }}
            extra={
              modernImage && (
                <Button
                  type='link'
                  icon={<DownloadOutlined />}
                  onClick={() => downloadImage(modernImage, 'modern-screenshot-capture.png')}
                >
                  Download
                </Button>
              )
            }
          >
            {modernImage ? (
              <img src={modernImage} alt='modern-screenshot capture' style={{ width: '100%', borderRadius: 4 }} />
            ) : (
              <Space direction='vertical' align='center' style={{ width: '100%', padding: 20 }}>
                <Text type='secondary'>No image</Text>
                <Button onClick={handleCaptureWithModern}>Capture</Button>
              </Space>
            )}
          </Card>
        </Flex>
      ),
    },
  ]

  return (
    <>
      {/* Floating control panel - draggable and collapsible */}
      <Card
        size='small'
        style={{
          position: 'fixed',
          left: position.x,
          top: position.y,
          width: isCollapsed ? 50 : 320,
          zIndex: 1000,
          cursor: isDragging ? 'grabbing' : 'default',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        }}
        styles={{
          body: {
            padding: isCollapsed ? 8 : 16,
          },
        }}
      >
        <div onMouseDown={handleMouseDown} style={{ cursor: 'grab' }}>
          <Flex justify='space-between' align='center'>
            <Tooltip title='Drag to move'>
              <DragOutlined style={{ fontSize: 16, color: '#999' }} />
            </Tooltip>
            {!isCollapsed && (
              <>
                <Text strong>Screenshot Control</Text>
                <Space>
                  <Badge
                    status={isCapturing ? 'processing' : 'success'}
                    text={isCapturing ? 'Capturing...' : 'Ready'}
                  />
                  <Button
                    type='text'
                    size='small'
                    icon={isCollapsed ? <FullscreenOutlined /> : <CloseOutlined />}
                    onClick={e => {
                      e.stopPropagation()
                      setIsCollapsed(!isCollapsed)
                    }}
                  />
                </Space>
              </>
            )}
            {isCollapsed && (
              <Button
                type='text'
                size='small'
                icon={<FullscreenOutlined />}
                onClick={e => {
                  e.stopPropagation()
                  setIsCollapsed(false)
                }}
              />
            )}
          </Flex>
        </div>

        {!isCollapsed && (
          <Space direction='vertical' style={{ width: '100%', marginTop: 16 }}>
            <Flex gap={8} wrap='wrap'>
              <Button
                type='primary'
                icon={<CameraOutlined />}
                onClick={handleCaptureWithSnapDOM}
                loading={isCapturing}
                disabled={isCapturing}
              >
                SnapDOM
              </Button>
              <Button
                icon={<CameraOutlined />}
                onClick={handleCaptureWithModern}
                loading={isCapturing}
                disabled={isCapturing}
              >
                modern
              </Button>
            </Flex>
            <Button
              block
              type='primary'
              icon={<CameraOutlined />}
              onClick={handleCaptureAll}
              loading={isCapturing}
              disabled={isCapturing}
            >
              Capture All
            </Button>
            {(snapdomImage || modernImage) && (
              <Button block danger icon={<ClearOutlined />} onClick={clearImages} disabled={isCapturing}>
                Clear
              </Button>
            )}

            {(captureTime.snapdom > 0 || captureTime.modern > 0) && (
              <Flex gap={16}>
                {captureTime.snapdom > 0 && (
                  <Text type='secondary' style={{ fontSize: 12 }}>
                    SnapDOM: {formatTime(captureTime.snapdom)}
                  </Text>
                )}
                {captureTime.modern > 0 && (
                  <Text type='secondary' style={{ fontSize: 12 }}>
                    modern: {formatTime(captureTime.modern)}
                  </Text>
                )}
              </Flex>
            )}

            {error && (
              <Alert message={`Error (${error.type})`} description={error.message} type='error' showIcon closable />
            )}
          </Space>
        )}
      </Card>

      {/* Screenshot results */}
      {(snapdomImage || modernImage) && (
        <Card
          title={
            <Title level={4} style={{ margin: 0 }}>
              Screenshot Results
            </Title>
          }
          style={{
            position: 'fixed',
            bottom: 20,
            left: 20,
            right: 20,
            maxHeight: '60vh',
            overflow: 'auto',
            zIndex: 999,
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          }}
        >
          <Tabs activeKey={activeTab} onChange={setActiveTab} items={tabItems} />
        </Card>
      )}
    </>
  )
}

export default ControlPanel
