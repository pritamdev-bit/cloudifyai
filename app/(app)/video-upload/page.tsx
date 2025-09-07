"use client"
import { useRouter } from 'next/navigation'
import React, { useState, useRef, useEffect } from 'react'
import toast, { Toaster } from 'react-hot-toast'


const VideoUpload = () => {
  const router = useRouter()
  const [file, setFile] = useState<File | null>(null)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [isUploading, setIsUploading] = useState(false)

  // Max file size 70 MB
  const MAX_FILE_SIZE = 70 * 1024 * 1024

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file) return;

    if (file.size > MAX_FILE_SIZE) {
      toast.error("File size is too large. Max file size is 70 MB.")
      return
    }
    setIsUploading(true)
    const formdata = new FormData()
    formdata.append("file", file as File)
    formdata.append("title", title)
    formdata.append("description", description)
    formdata.append("originalSize", file.size.toString())

    try {
      const response = await fetch("/api/video-upload", {
        method: "POST",
        body: formdata
      })

      if (!response.ok) {
        toast.error("Failed to upload video")
        throw new Error("Failed to upload video")
      }

      const data = await response.json()
      toast.success("Video uploaded successfully")
      router.push('/')
    } catch (error) {
      console.log(error)
      toast.error("Failed to upload video")
    } finally {
      setIsUploading(false)
    }

  }

  return (
    <div className="container mx-auto p-4">
      <Toaster
        position="top-center"
        reverseOrder={false}
        gutter={8}
        containerClassName=""
        containerStyle={{}}
        toasterId="default"
        toastOptions={{
          // Define default options
          className: '',
          duration: 5000,
          removeDelay: 1000,
          style: {
            background: '#363636',
            color: '#fff',
          },

          // Default options for specific types
          success: {
            duration: 3000,
            iconTheme: {
              primary: 'green',
              secondary: 'black',
            },
          },
        }}
      />
      <h1 className="text-2xl font-bold mb-4">Upload Video</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label">
            <span className="label-text">Title</span>
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input input-bordered w-full"
            required
          />
        </div>
        <div>
          <label className="label">
            <span className="label-text">Description</span>
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="textarea textarea-bordered w-full"
          />
        </div>
        <div>
          <label className="label">
            <span className="label-text">Video File</span>
          </label>
          <input
            type="file"
            accept="video/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="file-input file-input-bordered w-full"
            required
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isUploading}
        >
          {isUploading ? "Uploading..." : "Upload Video"}
        </button>
      </form>
    </div>
  )
}

export default VideoUpload
