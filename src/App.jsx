import { useRef } from 'react'
import { ConfigProvider, App as AntdApp } from 'antd'
import zhCN from 'antd/es/locale/zh_CN'
import ControlPanel from './components/ControlPanel'
import TestPage from './components/TestPage'
import 'antd/dist/reset.css'

function App() {
  const pageRef = useRef(null)

  return (
    <ConfigProvider
      prefixCls={'demo-snap-dom'}
      iconPrefixCls={'demo-snap-dom-icon'}
      locale={zhCN}
      theme={{
        token: {
          colorPrimary: '#49b9ad',
          colorInfo: '#49b9ad',
          borderRadius: 2,
        },
      }}
    >
      <AntdApp component={false}>
        {/* 测试页面内容 */}
        <div ref={pageRef}>
          <TestPage />
        </div>

        {/* 控制面板 */}
        <ControlPanel targetRef={pageRef} />
      </AntdApp>
    </ConfigProvider>
  )
}

export default App
