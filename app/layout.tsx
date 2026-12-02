import type { Metadata } from 'next'
import '@fontsource-variable/manrope'
import '@fontsource-variable/inter'
import './globals.css'
import './homepage.css'
import './v11.css'
export const metadata:Metadata={title:'Sado AI — Muloqot chegarasiz',description:'Turli tillar. Teng imkoniyatlar. O‘zbekistondan boshlanadigan inklyuziv texnologiya.'}
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="uz" suppressHydrationWarning><body>{children}</body></html>}
