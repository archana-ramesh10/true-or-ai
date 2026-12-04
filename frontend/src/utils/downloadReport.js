export function downloadReport(analysis) {
  const image = { ...analysis.image }
  delete image.url // keep the file small and free of embedded image data
  const report = {
    application: 'True or AI',
    notice: analysis.isDemo
      ? 'DEMO DATA - not the result of a real analysis.'
      : 'Findings describe evidence only and are not proof of origin.',
    ...analysis,
    image,
  }
  const url = URL.createObjectURL(new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' }))
  const link = document.createElement('a')
  link.href = url
  link.download = `true-or-ai-report-${analysis.id.replace(/[^\w-]/g, '_')}.json`
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
