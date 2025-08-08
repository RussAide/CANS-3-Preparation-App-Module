export function downloadText(filename, text){
  const blob = new Blob([text], { type:'text/plain' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = filename
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href), 2000)
}
