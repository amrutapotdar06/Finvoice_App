"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mic } from "lucide-react"

export function VoiceNotes() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-serif flex items-center gap-2">
          <Mic className="w-5 h-5" />
          Voice Input Tips
        </CardTitle>
        <CardDescription>Get the most out of voice expense tracking</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <h4 className="font-medium mb-2">Example Voice Commands:</h4>
            <div className="space-y-2">
              <Badge variant="outline" className="mr-2">
                "Coffee at Starbucks for $5.50"
              </Badge>
              <Badge variant="outline" className="mr-2">
                "Uber ride $12.30"
              </Badge>
              <Badge variant="outline" className="mr-2">
                "Grocery shopping $89.45"
              </Badge>
              <Badge variant="outline" className="mr-2">
                "Netflix subscription $15.99"
              </Badge>
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-2">Tips for Better Recognition:</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Speak clearly and at a normal pace</li>
              <li>• Include the amount with "dollar" or "$" symbol</li>
              <li>• Mention category keywords (coffee, uber, shopping, etc.)</li>
              <li>• Use a quiet environment for best results</li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
