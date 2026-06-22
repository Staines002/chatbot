import FloatingWidget from "@/components/chat/FloatingWidget";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex text-center">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-8">
          Jeppiaar Engineering College <br className="hidden sm:inline" />
          <span className="text-blue-600 dark:text-blue-400">AI Admissions Assistant</span>
        </h1>
      </div>
      
      <div className="text-center max-w-2xl text-zinc-600 dark:text-zinc-400 mb-12">
        <p className="mb-4">
          This is a demonstration page for the AI Admissions Assistant widget.
          In production, the widget will be embedded on the main college website.
        </p>
        <p>
          Click the chat icon in the bottom right corner to interact with the assistant.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl w-full mt-8">
        {[
          "Admissions & Eligibility",
          "Courses & Curriculum",
          "Fees & Scholarships",
          "Hostel & Campus Life",
          "Placements & Careers",
          "Transport & Facilities"
        ].map((category) => (
          <div key={category} className="p-6 bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-zinc-200 dark:border-zinc-800">
            <h3 className="font-semibold mb-2">{category}</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Ask the assistant about {category.toLowerCase()}.</p>
          </div>
        ))}
      </div>

      {/* The Floating Chat Widget */}
      <FloatingWidget />
    </main>
  );
}
