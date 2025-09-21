"use client"
import React, { useState } from "react"

const Page: React.FC = () => {
  const [section, setSection] = useState<"home" | "about" | "contact">("home")

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md fixed top-0 w-full z-10">
        <nav className="flex justify-center gap-8 p-4 text-gray-700 font-medium">
          {["home", "about", "contact"].map((s) => (
            <button
              key={s}
              onClick={() => setSection(s as any)}
              className={`capitalize transition hover:text-blue-600 ${
                section === s ? "text-blue-600 underline font-semibold" : ""
              }`}
            >
              {s}
            </button>
          ))}
        </nav>
      </header>

      {/* Content */}
      <main className="flex-1 pt-24 px-6">
        {section === "home" && (
          <section className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl font-bold text-gray-800 mb-3">
              Abdul Rehman's Website
            </h1>
            <p className="text-gray-600 mb-5">
              Ye simple professional website hai jo Next.js 15 aur Tailwind CSS se bani hai.
            </p>
            <img
              src="/hero.jpg"
              alt="Home"
              className="mx-auto rounded-lg shadow-lg w-48px h-100 max-w-md"
            />
          </section>
        )}

        {section === "about" && (
          <section className="max-w-xl mx-auto bg-white rounded-lg shadow p-6">
            <h2 className="text-3xl font-bold text-gray-800 mb-3">About Abdul Rehman</h2>
            <p className="text-gray-700 leading-relaxed">
              Mera naam Abdul Rehman hai. Main web development ka shaukeen hoon aur 
              clean aur responsive websites design karta hoon jo modern aur user-friendly hoti hain.
            </p>
          </section>
        )}

        {section === "contact" && (
          <section className="max-w-xl mx-auto bg-white rounded-lg shadow p-6">
            <h2 className="text-3xl font-bold text-gray-800 mb-3">Contact Abdul Rehman</h2>
            <p className="text-gray-700 mb-4">Aap mujh se is email ya phone par rabta kar saktay ho:</p>
            <div className="space-y-2">
              <a
                href="mailto:abdulrehmanbhatti976@gmail.com"
                className="block text-blue-600 hover:underline"
              >
                📧 abdulrehmanbhatti976@gmail.com
              </a>
              <a
                href="tel:+923458229007"
                className="block text-blue-600 hover:underline"
              >
                📞 +92 345 8229007
              </a>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 text-center text-sm text-gray-500 p-4">
        © {new Date().getFullYear()} Abdul Rehman. All rights reserved.
      </footer>
    </div>
  )
}

export default Page
