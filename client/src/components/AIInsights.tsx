import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { apiClient } from '../lib/api'
import { Sparkles, Loader2, AlertCircle, Copy, Check } from 'lucide-react'

export function AIInsights() {
  const [prompt, setPrompt] = useState('')
  const [copied, setCopied] = useState(false)

  const mutation = useMutation({
    mutationFn: (text: string) => apiClient.generateInsight(text),
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (prompt.trim().length < 10) return
    mutation.mutate(prompt)
  }

  const handleCopy = () => {
    if (mutation.data?.insight) {
      navigator.clipboard.writeText(mutation.data.insight)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const examplePrompts = [
    'Analyze recent GitHub trends and suggest how our team can improve code review efficiency',
    'What are the key factors affecting our merge time? Provide actionable recommendations',
    'Compare our repository metrics to industry standards and highlight areas for improvement',
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          AI-Powered Insights
        </h2>
        <p className="text-gray-600">
          Generate intelligent insights using Azure OpenAI to analyze data and
          provide recommendations
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card">
        <label
          htmlFor="prompt"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Your Prompt
        </label>
        <textarea
          id="prompt"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Enter your prompt here (at least 10 characters)..."
          className="input min-h-[120px] resize-none"
          minLength={10}
          maxLength={5000}
          required
        />
        <div className="flex items-center justify-between mt-2">
          <span className="text-sm text-gray-500">
            {prompt.length}/5000 characters
          </span>
          {prompt.length < 10 && prompt.length > 0 && (
            <span className="text-sm text-red-600">
              Minimum 10 characters required
            </span>
          )}
        </div>

        <button
          type="submit"
          className="btn-primary mt-4 w-full md:w-auto"
          disabled={mutation.isPending || prompt.trim().length < 10}
        >
          {mutation.isPending ? (
            <>
              <Loader2 className="inline w-4 h-4 mr-2 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="inline w-4 h-4 mr-2" />
              Generate Insight
            </>
          )}
        </button>
      </form>

      {mutation.isError && (
        <div className="card border-red-200 bg-red-50">
          <div className="flex items-start">
            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 mr-3 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-red-900">Error</h3>
              <p className="text-red-700 text-sm mt-1">
                {(mutation.error as Error).message ||
                  'Failed to generate insight'}
              </p>
            </div>
          </div>
        </div>
      )}

      {mutation.data && mutation.data.insight && (
        <div className="card border-primary-200 bg-primary-50">
          <div className="flex items-start justify-between mb-3">
            <h3 className="font-semibold text-primary-900 flex items-center">
              <Sparkles className="w-5 h-5 mr-2" />
              AI-Generated Insight
            </h3>
            <button
              onClick={handleCopy}
              className="flex items-center text-sm text-primary-700 hover:text-primary-900 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 mr-1" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-1" />
                  Copy
                </>
              )}
            </button>
          </div>
          <div className="prose prose-sm max-w-none">
            <p className="text-gray-800 whitespace-pre-wrap leading-relaxed">
              {mutation.data.insight}
            </p>
          </div>
        </div>
      )}

      <div className="card bg-blue-50 border-blue-200">
        <h3 className="font-semibold text-blue-900 mb-3 flex items-center">
          <Sparkles className="w-4 h-4 mr-2" />
          Example Prompts
        </h3>
        <div className="space-y-2">
          {examplePrompts.map((example, index) => (
            <button
              key={index}
              onClick={() => setPrompt(example)}
              className="block w-full text-left p-3 bg-white rounded-lg text-sm text-gray-700 hover:bg-blue-100 transition-colors"
            >
              "{example}"
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
