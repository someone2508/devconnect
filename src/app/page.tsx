import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Developer Jobs",

  description: "Explore software developer jobs, backend jobs, frontend jobs and full stack opportunities.",

  openGraph: {
    title: "Explore Developer Jobs",
    description: "Find your next engineering opportunity",
    url: "/jobs",
  }
}

export default function JobsPage() {
  return (
    <main>
      <h1>Explore Developer Jobs</h1>
    </main>
  )
}