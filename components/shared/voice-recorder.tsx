"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Mic, Square } from "lucide-react"

interface VoiceRecorderProps {
  onTranscription: (text: string, amount?: number, category?: string) => void
  className?: string
}

export function VoiceRecorder({ onTranscription, className }: VoiceRecorderProps) {
  const [isRecording, setIsRecording] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const recognitionRef = useRef<any>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const isStartingRef = useRef(false)

  useEffect(() => {
    // Check if browser supports speech recognition
    if (typeof window !== "undefined") {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition

      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition()
        recognitionRef.current.continuous = false
        recognitionRef.current.interimResults = true
        recognitionRef.current.lang = "en-US"
        recognitionRef.current.maxAlternatives = 1

        recognitionRef.current.onresult = (event: any) => {
          let interimTranscript = ""
          let finalTranscript = ""

          for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript
            if (event.results[i].isFinal) {
              finalTranscript += transcript
            } else {
              interimTranscript += transcript
            }
          }

          setTranscript(finalTranscript || interimTranscript)

          if (finalTranscript) {
            console.log("[v0] Final speech recognition result:", finalTranscript)
            if (timeoutRef.current) {
              clearTimeout(timeoutRef.current)
            }
            processTranscript(finalTranscript)
          }
        }

        recognitionRef.current.onerror = (event: any) => {
          console.error("[v0] Speech recognition error:", event.error)
          setIsRecording(false)
          setIsProcessing(false)
          isStartingRef.current = false

          if (timeoutRef.current) {
            clearTimeout(timeoutRef.current)
          }

          if (event.error === "aborted") {
            setTranscript("Recording stopped. Click to try again.")
          } else if (event.error === "no-speech") {
            setTranscript("No speech detected. Please try again.")
          } else if (event.error === "network") {
            setTranscript("Network error. Please check your connection.")
          } else if (event.error === "not-allowed") {
            setTranscript("Microphone access denied. Please allow microphone access.")
          } else {
            setTranscript("Speech recognition error. Please try again.")
          }
        }

        recognitionRef.current.onend = () => {
          console.log("[v0] Speech recognition ended")
          setIsRecording(false)
          isStartingRef.current = false

          if (timeoutRef.current) {
            clearTimeout(timeoutRef.current)
          }

          if (!transcript && !isProcessing) {
            setTranscript("Click the microphone to try again")
          }
        }

        recognitionRef.current.onstart = () => {
          console.log("[v0] Speech recognition started")
          setTranscript("")
          if (timeoutRef.current) {
            clearTimeout(timeoutRef.current)
          }

          timeoutRef.current = setTimeout(() => {
            if (recognitionRef.current && isRecording) {
              console.log("[v0] Auto-stopping recognition after timeout")
              recognitionRef.current.stop()
            }
          }, 10000)
        }
      }
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop()
        } catch (error) {
          console.log("[v0] Recognition already stopped")
        }
      }
    }
  }, [])

  const processTranscript = (text: string) => {
    setIsProcessing(true)

    // Simple parsing logic for expense data
    const lowerText = text.toLowerCase()

    // Extract amount (look for dollar amounts or numbers)
    const amountMatch = text.match(/\$?(\d+(?:\.\d{2})?)/)
    const amount = amountMatch ? Number.parseFloat(amountMatch[1]) : undefined

    // Extract category based on keywords
    let category = ""
    if (
      lowerText.includes("coffee") ||
      lowerText.includes("restaurant") ||
      lowerText.includes("food") ||
      lowerText.includes("lunch") ||
      lowerText.includes("dinner") ||
      lowerText.includes("starbucks") ||
      lowerText.includes("mcdonald")
    ) {
      category = "Food & Dining"
    } else if (
      lowerText.includes("uber") ||
      lowerText.includes("taxi") ||
      lowerText.includes("gas") ||
      lowerText.includes("transport") ||
      lowerText.includes("bus") ||
      lowerText.includes("train")
    ) {
      category = "Transportation"
    } else if (
      lowerText.includes("shopping") ||
      lowerText.includes("store") ||
      lowerText.includes("bought") ||
      lowerText.includes("amazon")
    ) {
      category = "Shopping"
    } else if (
      lowerText.includes("movie") ||
      lowerText.includes("entertainment") ||
      lowerText.includes("netflix") ||
      lowerText.includes("spotify")
    ) {
      category = "Entertainment"
    } else if (
      lowerText.includes("bill") ||
      lowerText.includes("utility") ||
      lowerText.includes("electric") ||
      lowerText.includes("water")
    ) {
      category = "Bills & Utilities"
    } else {
      category = "Other"
    }

    console.log("[v0] Processed voice input:", { text, amount, category })

    setTimeout(() => {
      onTranscription(text, amount, category)
      setIsProcessing(false)
      setTranscript("")
    }, 500)
  }

  const startRecording = () => {
    if (recognitionRef.current && !isStartingRef.current && !isRecording) {
      setTranscript("")
      setIsRecording(true)
      isStartingRef.current = true

      try {
        recognitionRef.current.start()
      } catch (error) {
        console.error("[v0] Error starting recognition:", error)
        setIsRecording(false)
        isStartingRef.current = false
        setTranscript("Failed to start recording. Please try again.")
      }
    } else if (!recognitionRef.current) {
      alert("Speech recognition is not supported in your browser. Please use Chrome, Edge, or Safari.")
    }
  }

  const stopRecording = () => {
    if (recognitionRef.current && isRecording) {
      try {
        recognitionRef.current.stop()
      } catch (error) {
        console.log("[v0] Recognition already stopped")
      }
    }

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    setIsRecording(false)
    isStartingRef.current = false
  }

  return (
    <Card className={className}>
      <CardContent className="p-6">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <Button
              onClick={isRecording ? stopRecording : startRecording}
              disabled={isProcessing}
              size="lg"
              className={`w-20 h-20 rounded-full ${
                isRecording
                  ? "bg-red-500 hover:bg-red-600 animate-pulse"
                  : "bg-gradient-to-r from-cyan-500 to-pink-500 hover:from-cyan-600 hover:to-pink-600"
              }`}
            >
              {isRecording ? <Square className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
            </Button>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium">
              {isRecording ? "Listening... (speak now)" : isProcessing ? "Processing..." : "Click to start recording"}
            </p>

            {transcript && (
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-sm">{transcript}</p>
              </div>
            )}

            <p className="text-xs text-muted-foreground">
              Say something like: "Coffee at Starbucks for $5.50" or "Uber ride $12.30"
              <br />
              {isRecording && "Recording will stop automatically after 10 seconds"}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
