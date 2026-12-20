import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "DevConnect - Developer Jobs",
    template: "%s | DevConnect"
  },

  description: "Discover developer jobs, connect with companies and build your carreer.",

  applicationName: "DevConnect",

  keywords: [
    "developer jobs",
    "software engineering jobs",
    "remote developer jobs",
    "technology carrear"
  ],

  authors: [
    {
      name: "DevConnect Team",
    }
  ],

  creator: "DevConnect",

  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
  ),

  openGraph: {
    type: "website",
    siteName: "DevConnect",
    title: "DevConnect - Developer Jobs",
    description: "Find your next opportunity in technology"
  }
}

export default function RootLayout({children, }: Readonly<{children: React.ReactNode;}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}