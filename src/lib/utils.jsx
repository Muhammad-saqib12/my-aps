import React from 'react'


export const cn = (...classes) => {
  return classes.filter(Boolean).join(' ')
}

export const formatDate = (dateString) => {
  if (!dateString) return '-'
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export const highlightText = (text, search) => {
  if (!search || !text) return text
  
  const regex = new RegExp(`(${search})`, 'gi')
  const parts = text.split(regex)
  
  return parts.map((part, index) =>
    regex.test(part) ? (
      <mark key={index} className="bg-yellow-200 dark:bg-yellow-800">
        {part}
      </mark>
    ) : (
      part
    )
  )
}
 export const exportToCSV = (heads, items, filename = 'export.csv') => {
  const rows = items.map(item => {
    return heads.map((head, index) => {
      if (index === heads.length - 1 && head === 'Actions') {
        return ''
      }
      const value = Object.values(item)[index]
      if (typeof value === 'object' && value !== null) {
        return ''
      }
      const stringValue = String(value || '')
      if (stringValue.includes(',') || stringValue.includes('"')) {
        return `"${stringValue.replace(/"/g, '""')}"`
      }
      return stringValue
    })
  })
  
  const csvContent = [
    heads.filter(h => h !== 'Actions').join(','),
    ...rows.map(row => row.filter((_, i) => heads[i] !== 'Actions').join(','))
  ].join('\n')
  
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  link.setAttribute('href', url)
  link.setAttribute('download', filename)
  link.style.visibility = 'hidden'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

