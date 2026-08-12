
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Piyush Nagar | AI Developer Portfolio',
  description:
    'AI Developer Portfolio of Piyush Nagar - Python, FastAPI, React, Machine Learning, NLP, and Full Stack Projects.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased">
        {children}
      </body>
    </html>
  )
}