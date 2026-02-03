import SnapDOM from '@zumer/snapdom'
import { domToPng } from 'modern-screenshot'
import { useState } from 'react'

import './ControlPanel.css'

function ControlPanel({ targetRef }) {
  const [snapdomImage, setSnapdomImage] = useState(null)
  const [modernImage, setModernImage] = useState(null)
  const [isCapturing, setIsCapturing] = useState(false)
  const [activeTab, setActiveTab] = useState('snapdom')
  const [captureTime, setCaptureTime] = useState({ snapdom: 0, modern: 0 })
  const [error, setError] = useState(null)

  const captureWithSnapDOM = async () => {
    if (!targetRef.current) return
    setIsCapturing(true)
    setError(null)
    const startTime = performance.now()
    
    console.log('开始 SnapDOM 截图...')
    console.log('目标元素:', targetRef.current)
    
    try {
      // 最简配置，避免所有可能导致问题的选项
      const img = await SnapDOM.toPng(targetRef.current, {
        scale: 1,
        quality: 0.9,
        fast: true,  // 快速模式，跳过一些处理
      })
      
      console.log('截图成功:', img)
      
      if (img && img.src) {
        setSnapdomImage(img.src)
        setCaptureTime(prev => ({ ...prev, snapdom: Math.round(performance.now() - startTime) }))
      } else {
        throw new Error('截图返回无效结果')
      }
    } catch (err) {
      console.error('SnapDOM capture failed:', err)
      console.error('错误详情:', err.stack)
      setError({ type: 'snapdom', message: err.message })
      alert(`SnapDOM 截图失败: ${err.message}`)
    } finally {
      setIsCapturing(false)
    }
  }

  const captureWithModern = async () => {
    if (!targetRef.current) return
    setIsCapturing(true)
    setError(null)
    const startTime = performance.now()
    try {
      const dataUrl = await domToPng(targetRef.current, {
        scale: 1,
        quality: 0.9,
      })
      setModernImage(dataUrl)
      setCaptureTime(prev => ({ ...prev, modern: Math.round(performance.now() - startTime) }))
    } catch (err) {
      console.error('modern-screenshot capture failed:', err)
      setError({ type: 'modern', message: err.message })
      alert('modern-screenshot 截图失败: ' + err.message)
    } finally {
      setIsCapturing(false)
    }
  }

  const captureAll = async () => {
    await captureWithSnapDOM()
    await captureWithModern()
  }

  const downloadImage = (dataUrl, filename) => {
    const link = document.createElement('a')
    link.download = filename
    link.href = dataUrl
    link.click()
  }

  const clearImages = () => {
    setSnapdomImage(null)
    setModernImage(null)
    setCaptureTime({ snapdom: 0, modern: 0 })
    setError(null)
  }

  return (
    <>
      {/* 悬浮控制面板 */}
      <div className="floating-controls">
        <div className="controls-header">
          <span className="controls-title">📷 截图控制</span>
          <span className={`capture-status ${isCapturing ? 'capturing' : ''}`}>
            {isCapturing ? '截图中...' : '就绪'}
          </span>
        </div>
        <div className="controls-buttons">
          <button 
            onClick={captureWithSnapDOM} 
            disabled={isCapturing}
            className="btn-snapdom"
          >
            SnapDOM 截图
          </button>
          <button 
            onClick={captureWithModern} 
            disabled={isCapturing}
            className="btn-modern"
          >
            modern-screenshot
          </button>
          <button 
            onClick={captureAll} 
            disabled={isCapturing}
            className="btn-all"
          >
            同时截图
          </button>
          {(snapdomImage || modernImage) && (
            <button onClick={clearImages} className="btn-clear">
              清除结果
            </button>
          )}
        </div>
        {(captureTime.snapdom > 0 || captureTime.modern > 0) && (
          <div className="timing-info">
            {captureTime.snapdom > 0 && <span>SnapDOM: {captureTime.snapdom}ms</span>}
            {captureTime.modern > 0 && <span>modern: {captureTime.modern}ms</span>}
          </div>
        )}
        {error && (
          <div className="error-info">
            <span>❌ {error.type} 错误: {error.message.slice(0, 50)}...</span>
          </div>
        )}
      </div>

      {/* 截图结果展示 */}
      {(snapdomImage || modernImage) && (
        <div className="results-panel">
          <div className="results-header">
            <h2>📊 截图结果对比</h2>
            <div className="results-tabs">
              <button 
                className={activeTab === 'snapdom' ? 'active' : ''}
                onClick={() => setActiveTab('snapdom')}
              >
                SnapDOM
                {snapdomImage && <span className="badge success">✓</span>}
              </button>
              <button 
                className={activeTab === 'modern' ? 'active' : ''}
                onClick={() => setActiveTab('modern')}
              >
                modern-screenshot
                {modernImage && <span className="badge success">✓</span>}
              </button>
              <button 
                className={activeTab === 'compare' ? 'active' : ''}
                onClick={() => setActiveTab('compare')}
              >
                并排对比
              </button>
            </div>
          </div>

          <div className="results-content">
            {activeTab === 'snapdom' && snapdomImage && (
              <>
                <div className="result-header">
                  <h3>SnapDOM 截图结果 <small>({captureTime.snapdom}ms)</small></h3>
                  <button
                    onClick={() => downloadImage(snapdomImage, 'snapdom-capture.png')}
                    className="btn-download"
                  >
                    下载 PNG
                  </button>
                </div>
                <div className="result-image-container">
                  <img src={snapdomImage} alt="SnapDOM capture" />
                </div>
              </>
            )}

            {activeTab === 'snapdom' && !snapdomImage && (
              <div className="result-empty">
                <p>尚未生成 SnapDOM 截图</p>
                <button onClick={captureWithSnapDOM} className="btn-snapdom">
                  立即截图
                </button>
              </div>
            )}

            {activeTab === 'modern' && modernImage && (
              <>
                <div className="result-header">
                  <h3>modern-screenshot 截图结果 <small>({captureTime.modern}ms)</small></h3>
                  <button
                    onClick={() => downloadImage(modernImage, 'modern-screenshot-capture.png')}
                    className="btn-download"
                  >
                    下载 PNG
                  </button>
                </div>
                <div className="result-image-container">
                  <img src={modernImage} alt="modern-screenshot capture" />
                </div>
              </>
            )}

            {activeTab === 'modern' && !modernImage && (
              <div className="result-empty">
                <p>尚未生成 modern-screenshot 截图</p>
                <button onClick={captureWithModern} className="btn-modern">
                  立即截图
                </button>
              </div>
            )}

            {activeTab === 'compare' && (
              <div className="compare-view">
                <div className="compare-column">
                  <h4>SnapDOM {captureTime.snapdom > 0 && <small>({captureTime.snapdom}ms)</small>}</h4>
                  {snapdomImage ? (
                    <>
                      <div className="result-image-container">
                        <img src={snapdomImage} alt="SnapDOM capture" />
                      </div>
                      <button
                        onClick={() => downloadImage(snapdomImage, 'snapdom-capture.png')}
                        className="btn-download"
                      >
                        下载
                      </button>
                    </>
                  ) : (
                      <div className="result-empty small">
                        <p>无截图</p>
                        <button onClick={captureWithSnapDOM} className="btn-snapdom">
                          截图
                        </button>
                      </div>
                  )}
                </div>
                <div className="compare-column">
                  <h4>modern-screenshot {captureTime.modern > 0 && <small>({captureTime.modern}ms)</small>}</h4>
                  {modernImage ? (
                    <>
                      <div className="result-image-container">
                        <img src={modernImage} alt="modern-screenshot capture" />
                      </div>
                      <button
                        onClick={() => downloadImage(modernImage, 'modern-screenshot-capture.png')}
                        className="btn-download"
                      >
                        下载
                      </button>
                    </>
                  ) : (
                      <div className="result-empty small">
                        <p>无截图</p>
                        <button onClick={captureWithModern} className="btn-modern">
                          截图
                        </button>
                      </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default ControlPanel
