import { useState, useMemo } from 'react'

function App() {
  const [input, setInput] = useState('')
  const [copied, setCopied] = useState(false)

  const cleanInput = (str) => {
    return str.replace(/[\s,]+/g, '').toUpperCase()
  }

  const { result, error } = useMemo(() => {
    const cleaned = cleanInput(input)

    if (!cleaned) {
      return { result: '', error: '' }
    }

    if (!/^[0-9A-F]*$/.test(cleaned)) {
      return { result: '', error: '包含无效的16进制字符' }
    }

    if (cleaned.length % 2 !== 0) {
      return { result: '', error: '16进制字符数量必须为偶数' }
    }

    let resultStr = ''
    for (let i = 0; i < cleaned.length; i += 2) {
      const hexPair = cleaned.slice(i, i + 2)
      const charCode = parseInt(hexPair, 16)
      resultStr += String.fromCharCode(charCode)
    }

    return { result: resultStr, error: '' }
  }, [input])

  const handleCopy = async () => {
    if (result) {
      try {
        await navigator.clipboard.writeText(result)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      } catch (err) {
        console.error('Failed to copy:', err)
      }
    }
  }

  const handleClear = () => {
    setInput('')
    setCopied(false)
  }

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText()
      setInput(text)
    } catch (err) {
      console.error('Failed to paste:', err)
    }
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0d1117', color: '#c9d1d9', padding: '2rem' }}>
      <div style={{ maxWidth: '48rem', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>
            Hex to ASCII
          </h1>
          <p style={{ color: '#8b949e', fontSize: '0.875rem' }}>
            16进制字符串转换器 - 支持空格、换行、逗号分隔
          </p>
        </div>

        {/* Input Section */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#8b949e', marginBottom: '0.5rem' }}>
            输入 16 进制字符串
          </label>
          <div style={{ position: 'relative' }}>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="例如: 42 35 37 39 39 59 30 31 35 31 53 30 30 32 30 30 31"
              style={{
                width: '100%',
                height: '10rem',
                backgroundColor: '#161b22',
                border: '1px solid #30363d',
                borderRadius: '0.5rem',
                padding: '1rem',
                color: '#c9d1d9',
                fontFamily: 'monospace',
                fontSize: '0.875rem',
                resize: 'none',
                outline: 'none',
              }}
              spellCheck="false"
            />
            <button
              onClick={handlePaste}
              style={{
                position: 'absolute',
                top: '0.5rem',
                right: '0.5rem',
                padding: '0.25rem 0.75rem',
                fontSize: '0.75rem',
                backgroundColor: '#21262d',
                border: '1px solid #30363d',
                borderRadius: '0.25rem',
                color: '#8b949e',
                cursor: 'pointer',
              }}
            >
              粘贴
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div style={{
            marginBottom: '1rem',
            padding: '0.75rem',
            backgroundColor: 'rgba(248, 81, 73, 0.1)',
            border: '1px solid rgba(248, 81, 73, 0.3)',
            borderRadius: '0.5rem',
            color: '#f85149',
            fontSize: '0.875rem',
          }}>
            {error}
          </div>
        )}

        {/* Output Section */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#8b949e', marginBottom: '0.5rem' }}>
            ASCII 结果
          </label>
          <div style={{
            width: '100%',
            minHeight: '5rem',
            backgroundColor: '#161b22',
            border: '1px solid #30363d',
            borderRadius: '0.5rem',
            padding: '1rem',
            fontFamily: 'monospace',
            color: result ? '#7ee787' : '#484f58',
            fontSize: '0.875rem',
            wordBreak: 'break-all',
          }}>
            {result || '转换结果将显示在这里...'}
          </div>
        </div>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: '0.75rem', flexDirection: 'column' }}>
          <button
            onClick={handleCopy}
            disabled={!result}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1rem',
              borderRadius: '0.5rem',
              fontWeight: '500',
              cursor: result ? 'pointer' : 'not-allowed',
              backgroundColor: copied ? '#238636' : (result ? '#238636' : '#21262d'),
              color: result ? 'white' : '#484f58',
              border: 'none',
            }}
          >
            {copied ? '已复制' : '复制结果'}
          </button>
          <button
            onClick={handleClear}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1rem',
              backgroundColor: '#21262d',
              border: '1px solid #30363d',
              borderRadius: '0.5rem',
              color: '#c9d1d9',
              fontWeight: '500',
              cursor: 'pointer',
            }}
          >
            清空输入
          </button>
        </div>

        {/* Info */}
        <div style={{
          marginTop: '2rem',
          padding: '1rem',
          backgroundColor: '#161b22',
          border: '1px solid #30363d',
          borderRadius: '0.5rem',
        }}>
          <h3 style={{ fontSize: '0.875rem', fontWeight: '500', color: '#8b949e', marginBottom: '0.5rem' }}>使用说明</h3>
          <ul style={{ fontSize: '0.75rem', color: '#8b949e', paddingLeft: '1.25rem', margin: 0 }}>
            <li>支持空格、换行符、逗号分隔的16进制输入</li>
            <li>实时转换，输入即显示结果</li>
            <li>自动过滤非16进制字符并提示错误</li>
            <li>示例输入: 42 35 37 39 39 59 30 31 35 31 53 30 30 32 30 30 31 → B5799Y0151S002001</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default App
