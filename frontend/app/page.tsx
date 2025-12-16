'use client'

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-dark-zinc text-black dark:text-white transition-colors">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-center">
            Demo Chat Application
          </h1>
          
          <div className="bg-white dark:bg-zinc-900 border border-black dark:border-zinc-700 rounded-lg p-8 shadow-lg">
            <p className="text-lg mb-4">
              Welcome to the chat application. The backend API will be connected soon.
            </p>
            
            <div className="mt-8 space-y-4">
              <div className="h-64 bg-zinc-100 dark:bg-zinc-800 rounded border border-zinc-300 dark:border-zinc-700 p-4 flex items-center justify-center">
                <p className="text-zinc-500 dark:text-zinc-400">
                  Chat interface will appear here
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

