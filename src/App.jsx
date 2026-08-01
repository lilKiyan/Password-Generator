import { useState } from 'react'

function App() {
  const [passwordLength, setPasswordLength] = useState(12)
  const [generatedPassword, setGeneratedPassword] = useState("")

  const [includeUppercase, setIncludeUppercase] = useState(true)
  const [includeLowercase, setIncludeLowercase] = useState(true)
  const [includeNumbers, setIncludeNumbers] = useState(true)
  const [includeSymbols, setIncludeSymbols] = useState(true)

  function generatePassword() {
    let chars = ''
    if (includeUppercase) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    if (includeLowercase) chars += 'abcdefghijklmnopqrstuvwxyz'
    if (includeNumbers) chars += '0123456789'
    if (includeSymbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?'

    if (chars === '') {
      setGeneratedPassword('لطفاً حداقل یک گزینه را انتخاب کنید')
      return
    }

    let password = ''
    for (let i = 0; i < passwordLength; i++) {
      const randomIndex = Math.floor(Math.random() * chars.length)
      password += chars[randomIndex]
    }

    setGeneratedPassword(password)
  }

  function copyToClipboard() {
    navigator.clipboard.writeText(generatedPassword)
  }

  // محاسبه قدرت رمز عبور
  const getStrength = () => {
    if (!generatedPassword || generatedPassword.startsWith('لطفاً')) return null
    const types = [includeUppercase, includeLowercase, includeNumbers, includeSymbols].filter(Boolean).length
    if (passwordLength >= 16 && types === 4) return { label: 'بسیار قوی', color: 'text-blue-400', bg: 'bg-blue-500', width: 'w-full' }
    if (passwordLength >= 12 && types >= 3) return { label: 'قوی', color: 'text-green-400', bg: 'bg-green-500', width: 'w-3/4' }
    if (passwordLength >= 8 && types >= 2) return { label: 'متوسط', color: 'text-yellow-400', bg: 'bg-yellow-500', width: 'w-1/2' }
    return { label: 'ضعیف', color: 'text-red-400', bg: 'bg-red-500', width: 'w-1/4' }
  }

  const strength = getStrength()

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-950 via-slate-950 to-gray-900 text-white flex items-center justify-center p-4">
      <div className="bg-gray-900/80 backdrop-blur-sm rounded-3xl p-8 w-full max-w-md border border-gray-800 shadow-2xl shadow-black/50">

        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🔐</div>
          <h1 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
            Password Generator
          </h1>
          <p className="text-gray-500 text-sm mt-1">رمز عبور امن و تصادفی بساز</p>
        </div>

        <div className="relative bg-gray-950 rounded-2xl p-5 mb-6 border border-gray-800 text-center">
          <span className="text-xl font-mono text-green-400 break-all tracking-wider">
            {generatedPassword || 'برای تولید کلیک کن'}
          </span>

          {strength && (
            <div className="mt-4">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs text-gray-500">قدرت رمز:</span>
                <span className={`text-xs font-bold ${strength.color}`}>{strength.label}</span>
              </div>
              <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all duration-500 ${strength.bg} ${strength.width}`} />
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-3 mb-8">
          <button
            onClick={generatePassword}
            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 rounded-2xl transition-all duration-300 shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30 active:scale-95 cursor-pointer"
          >
            🔄 تولید رمز
          </button>
          <button
            onClick={copyToClipboard}
            className="bg-gray-800 hover:bg-gray-700 text-white font-bold py-3 px-5 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 cursor-pointer border border-gray-700 hover:border-gray-600"
          >
            📋 کپی
          </button>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm text-gray-400">طول رمز</label>
            <span className="text-lg font-bold text-white">{passwordLength}</span>
          </div>
          <input
            type="range"
            min="6"
            max="32"
            value={passwordLength}
            onChange={(e) => setPasswordLength(Number(e.target.value))}
            className="w-full h-2 bg-gray-800 rounded-full appearance-none cursor-pointer accent-blue-500 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-lg"
          />
          <div className="flex justify-between text-xs text-gray-600 mt-1">
            <span>6</span>
            <span>32</span>
          </div>
        </div>

<div className="space-y-2.5">
  {[
    { state: includeUppercase, setter: setIncludeUppercase, label: 'حروف بزرگ', example: 'ABC' },
    { state: includeLowercase, setter: setIncludeLowercase, label: 'حروف کوچک', example: 'abc' },
    { state: includeNumbers, setter: setIncludeNumbers, label: 'اعداد', example: '123' },
    { state: includeSymbols, setter: setIncludeSymbols, label: 'سمبل‌ها', example: '!@#' },
  ].map(({ state, setter, label, example }) => (
    <div
      key={label}
      onClick={() => setter(!state)}
      className="flex items-center justify-between px-4 py-3 bg-gray-950 rounded-xl border border-gray-800 hover:border-gray-600 cursor-pointer transition-all duration-200 group"
      role="switch"
      aria-checked={state}
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setter(!state) } }}
    >
      <span className="text-sm text-gray-300 select-none">
        {label} <span className="text-[11px] text-gray-600 ml-1">({example})</span>
      </span>

      <span
        className={`relative inline-flex w-11 h-6 rounded-full transition-colors duration-300 ease-in-out ${
          state ? 'bg-blue-600 shadow-[0_0_8px_rgba(37,99,235,0.5)]' : 'bg-gray-700'
        }`}
      >
        <span
          className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ease-in-out ${
            state ? 'translate-x-5' : 'translate-x-0.5'
          }`}
        />
      </span>
    </div>
  ))}
</div>
      </div>
    </main>
  )
}

export default App