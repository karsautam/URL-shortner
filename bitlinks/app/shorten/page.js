'use client'
import React, { useState } from 'react'
import Link from 'next/link'

const Shorten = () => {
  const [url, setUrl] = useState("")
  const [shortUrl, setShortUrl] = useState("")
  const [generated, setGenerated] = useState("")

  const handleGenerate = () => {
    fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        url,
        shorturl: shortUrl,
      }),
    })
      .then((res) => res.json())
      .then((result) => {
        setUrl("")
        setShortUrl("")
       setGenerated(`${process.env.NEXT_PUBLIC_HOST}/${shortUrl}`)
        alert(result.message)
      })
      .catch((error) => console.error(error))
  }

  return (
    <div className="mx-auto max-w-lg bg-purple-100 my-16 p-8 rounded-lg flex flex-col gap-4">
      <h1 className="font-bold text-lg">Generate your short URLs</h1>

      <input
        type="text"
        value={url}
        className="px-4 py-2 focus:outline-purple-600 rounded-md bg-white"
        placeholder="Enter your URL"
        onChange={(e) => setUrl(e.target.value)}
      />

      <input
        type="text"
        value={shortUrl}
        className="px-4 py-2 focus:outline-purple-600 rounded-md bg-white"
        placeholder="Enter your preferred short URL text"
        onChange={(e) => setShortUrl(e.target.value)}
      />

      <button
        onClick={handleGenerate}
        className="bg-purple-500 rounded-lg shadow-lg py-2 font-bold text-white hover:bg-purple-700 transition"
      >
        Generate
      </button>

      {generated && (
        <div>
          <span className="font-semibold">Your Link: </span>
          <code className="block mt-1">
            <a
              href={generated}
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-700 underline"
            >
              {generated}
            </a>
          </code>
        </div>
      )}
    </div>
  )
}

export default Shorten


