import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
    title: 'BhoovanMart - Swadeshi First Marketplace',
    description: 'India\'s digital commerce and manufacturing identity infrastructure.',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    )
}
