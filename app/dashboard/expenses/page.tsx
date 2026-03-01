"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Mic,
  Plus,
  Search,
  Filter,
  Download,
  CalendarIcon,
  ShoppingBag,
  Car,
  Coffee,
  Home,
  Zap,
  CreditCard,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Edit,
  Trash2,
  Calendar,
  Target,
  IndianRupee,
  Frown,
  Smile,
  Meh,
  Angry,
  CloudLightning as Lightning,
} from "lucide-react"
import { format } from "date-fns"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts"
import { VoiceRecorder } from "@/components/shared/voice-recorder"
import { ExpenseForm } from "@/components/shared/expense-form"
import { VoiceNotes } from "@/components/shared/voice-notes"

const emotionCategories = [
  { emotion: "joy", icon: Smile, color: "bg-green-500", label: "Happy Spending" },
  { emotion: "sadness", icon: Frown, color: "bg-blue-500", label: "Comfort Spending" },
  { emotion: "anger", icon: Angry, color: "bg-red-500", label: "Stress Spending" },
  { emotion: "fear", icon: Lightning, color: "bg-yellow-500", label: "Anxiety Spending" },
  { emotion: "surprise", icon: Zap, color: "bg-purple-500", label: "Impulse Spending" },
  { emotion: "neutral", icon: Meh, color: "bg-gray-500", label: "Routine Spending" },
]

const categories = [
  { name: "Food & Dining", icon: Coffee, color: "bg-orange-500" },
  { name: "Transportation", icon: Car, color: "bg-blue-500" },
  { name: "Shopping", icon: ShoppingBag, color: "bg-purple-500" },
  { name: "Entertainment", icon: Coffee, color: "bg-pink-500" },
  { name: "Movies & Shows", icon: Calendar, color: "bg-teal-500" },
  { name: "Birthday & Gifts", icon: Target, color: "bg-indigo-500" },
  { name: "Travel & Vacation", icon: Car, color: "bg-cyan-500" },
  { name: "Healthcare", icon: CreditCard, color: "bg-green-500" },
  { name: "Fitness & Sports", icon: Target, color: "bg-emerald-500" },
  { name: "Education & Learning", icon: Coffee, color: "bg-violet-500" },
  { name: "Bills & Utilities", icon: Zap, color: "bg-yellow-500" },
  { name: "Housing & Rent", icon: Home, color: "bg-slate-500" },
  { name: "Insurance", icon: CreditCard, color: "bg-blue-600" },
  { name: "Subscriptions", icon: Coffee, color: "bg-purple-600" },
  { name: "Pet Care", icon: Coffee, color: "bg-amber-500" },
  { name: "Charity & Donations", icon: Target, color: "bg-rose-500" },
  { name: "Business Expenses", icon: CreditCard, color: "bg-gray-600" },
  { name: "Taxes & Fees", icon: DollarSign, color: "bg-red-600" },
  { name: "Investments", icon: TrendingUp, color: "bg-green-600" },
  { name: "Other", icon: DollarSign, color: "bg-gray-500" },
]

const mockTransactions = [
  {
    id: 1,
    description: "Starbucks Coffee",
    amount: 5.5,
    category: "Food & Dining",
    emotion: "joy",
    emotionScore: 0.8,
    date: new Date("2024-01-15"),
    paymentMethod: "Credit Card",
    location: "Downtown",
  },
  {
    id: 2,
    description: "Uber Ride",
    amount: 12.3,
    category: "Transportation",
    emotion: "neutral",
    emotionScore: 0.6,
    date: new Date("2024-01-15"),
    paymentMethod: "Debit Card",
    location: "City Center",
  },
  {
    id: 3,
    description: "Grocery Shopping",
    amount: 89.45,
    category: "Food & Dining",
    emotion: "sadness",
    emotionScore: 0.7,
    date: new Date("2024-01-14"),
    paymentMethod: "Credit Card",
    location: "Whole Foods",
  },
  {
    id: 4,
    description: "Netflix Subscription",
    amount: 15.99,
    category: "Entertainment",
    emotion: "joy",
    emotionScore: 0.9,
    date: new Date("2024-01-14"),
    paymentMethod: "Credit Card",
    location: "Online",
  },
  {
    id: 5,
    description: "Gas Station",
    amount: 45.2,
    category: "Transportation",
    emotion: "anger",
    emotionScore: 0.75,
    date: new Date("2024-01-13"),
    paymentMethod: "Credit Card",
    location: "Shell Station",
  },
]

const monthlyData = [
  { month: "Jan", amount: 2400 },
  { month: "Feb", amount: 1398 },
  { month: "Mar", amount: 2800 },
  { month: "Apr", amount: 3908 },
  { month: "May", amount: 2800 },
  { month: "Jun", amount: 3200 },
]

const categoryData = [
  { name: "Food & Dining", value: 1200, color: "#f97316" },
  { name: "Transportation", value: 800, color: "#3b82f6" },
  { name: "Shopping", value: 600, color: "#8b5cf6" },
  { name: "Bills & Utilities", value: 400, color: "#eab308" },
  { name: "Entertainment", value: 240, color: "#ec4899" },
]

export default function ExpensesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedEmotion, setSelectedEmotion] = useState("all")
  const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined,
  })
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false)
  const [isEditExpenseOpen, setIsEditExpenseOpen] = useState(false)
  const [editingExpense, setEditingExpense] = useState<any>(null)
  const [currency, setCurrency] = useState<"USD" | "INR">("INR")
  const [newExpense, setNewExpense] = useState({
    description: "",
    amount: "",
    category: "",
    date: new Date(),
    paymentMethod: "",
    location: "",
  })
  const [transactions, setTransactions] = useState(mockTransactions)
  const [showVoiceRecorder, setShowVoiceRecorder] = useState(false)
  const [isLoadingEmotion, setIsLoadingEmotion] = useState(false)
  const [currentMood, setCurrentMood] = useState<string>("neutral")

  useEffect(() => {
    const detectOverallMood = () => {
      if (transactions.length === 0) return "neutral"

      const recentTransactions = transactions.slice(0, 5)
      const emotionCounts = recentTransactions.reduce(
        (acc, transaction) => {
          acc[transaction.emotion] = (acc[transaction.emotion] || 0) + 1
          return acc
        },
        {} as Record<string, number>,
      )

      const dominantEmotion = Object.entries(emotionCounts).reduce((a, b) =>
        emotionCounts[a[0]] > emotionCounts[b[0]] ? a : b,
      )[0]

      setCurrentMood(dominantEmotion)
    }

    detectOverallMood()
  }, [transactions])

  useEffect(() => {
    document.body.className = `mood-${currentMood} mood-transition`
    return () => {
      document.body.className = ""
    }
  }, [currentMood])

  const detectEmotionFallback = (text: string) => {
    const lowerText = text.toLowerCase()

    // Positive emotions - joy/happiness
    if (
      lowerText.includes("happy") ||
      lowerText.includes("great") ||
      lowerText.includes("awesome") ||
      lowerText.includes("love") ||
      lowerText.includes("excited") ||
      lowerText.includes("wonderful") ||
      lowerText.includes("amazing") ||
      lowerText.includes("fantastic") ||
      lowerText.includes("celebration") ||
      lowerText.includes("birthday") ||
      lowerText.includes("gift") ||
      lowerText.includes("treat") ||
      lowerText.includes("delicious") ||
      lowerText.includes("perfect") ||
      lowerText.includes("brilliant") ||
      lowerText.includes("thrilled") ||
      lowerText.includes("enjoy") ||
      lowerText.includes("pleasure") ||
      lowerText.includes("reward") ||
      lowerText.includes("deserve") ||
      // Context-based joy detection
      (lowerText.includes("coffee") && (lowerText.includes("morning") || lowerText.includes("good"))) ||
      (lowerText.includes("dinner") && lowerText.includes("friends")) ||
      (lowerText.includes("movie") && lowerText.includes("date"))
    ) {
      return { emotion: "joy", score: 0.8 }
    }
    // Sadness/comfort spending
    else if (
      lowerText.includes("sad") ||
      lowerText.includes("tired") ||
      lowerText.includes("depressed") ||
      lowerText.includes("comfort") ||
      lowerText.includes("lonely") ||
      lowerText.includes("down") ||
      lowerText.includes("blue") ||
      lowerText.includes("upset") ||
      lowerText.includes("comfort food") ||
      lowerText.includes("feeling bad") ||
      lowerText.includes("rough day") ||
      lowerText.includes("need this") ||
      lowerText.includes("cheer up") ||
      lowerText.includes("ice cream") ||
      lowerText.includes("chocolate") ||
      // Context-based sadness detection
      (lowerText.includes("late night") && lowerText.includes("food")) ||
      (lowerText.includes("delivery") && lowerText.includes("home alone"))
    ) {
      return { emotion: "sadness", score: 0.7 }
    }
    // Anger/frustration
    else if (
      lowerText.includes("angry") ||
      lowerText.includes("frustrated") ||
      lowerText.includes("annoyed") ||
      lowerText.includes("expensive") ||
      lowerText.includes("overpriced") ||
      lowerText.includes("rip off") ||
      lowerText.includes("mad") ||
      lowerText.includes("furious") ||
      lowerText.includes("irritated") ||
      lowerText.includes("hate") ||
      lowerText.includes("ridiculous") ||
      lowerText.includes("outrageous") ||
      lowerText.includes("scam") ||
      lowerText.includes("waste") ||
      lowerText.includes("stupid") ||
      // Context-based anger detection
      (lowerText.includes("gas") && lowerText.includes("price")) ||
      (lowerText.includes("parking") && lowerText.includes("ticket"))
    ) {
      return { emotion: "anger", score: 0.75 }
    }
    // Fear/anxiety
    else if (
      lowerText.includes("worried") ||
      lowerText.includes("anxious") ||
      lowerText.includes("emergency") ||
      lowerText.includes("urgent") ||
      lowerText.includes("scared") ||
      lowerText.includes("nervous") ||
      lowerText.includes("panic") ||
      lowerText.includes("stress") ||
      lowerText.includes("pressure") ||
      lowerText.includes("medical") ||
      lowerText.includes("hospital") ||
      lowerText.includes("repair") ||
      lowerText.includes("fix") ||
      // Context-based fear detection
      (lowerText.includes("car") && lowerText.includes("broke")) ||
      (lowerText.includes("phone") && lowerText.includes("cracked"))
    ) {
      return { emotion: "fear", score: 0.7 }
    }
    // Surprise/impulse
    else if (
      lowerText.includes("wow") ||
      lowerText.includes("sudden") ||
      lowerText.includes("unexpected") ||
      lowerText.includes("impulse") ||
      lowerText.includes("surprise") ||
      lowerText.includes("spontaneous") ||
      lowerText.includes("random") ||
      lowerText.includes("unplanned") ||
      lowerText.includes("just saw") ||
      lowerText.includes("couldn't resist") ||
      lowerText.includes("had to buy") ||
      lowerText.includes("sale") ||
      lowerText.includes("discount") ||
      // Context-based surprise detection
      (lowerText.includes("shopping") && lowerText.includes("found")) ||
      (lowerText.includes("deal") && lowerText.includes("too good"))
    ) {
      return { emotion: "surprise", score: 0.8 }
    } else {
      return { emotion: "neutral", score: 0.6 }
    }
  }

  const detectEmotion = async (text: string) => {
    if (!text) return { emotion: "neutral", score: 0.5 }

    try {
      return detectEmotionFallback(text)
    } catch (error) {
      console.error("[v0] Emotion detection error:", error)
      return { emotion: "neutral", score: 0.5 }
    }
  }

  const convertCurrency = (amount: number) => {
    const exchangeRate = 83.5 // USD to INR rate
    return currency === "USD" ? amount / exchangeRate : amount
  }

  const formatCurrency = (amount: number) => {
    const convertedAmount = convertCurrency(amount)
    return currency === "INR" ? `₹${convertedAmount.toFixed(2)}` : `$${convertedAmount.toFixed(2)}`
  }

  const handleVoiceTranscription = async (text: string, amount?: number, category?: string) => {
    console.log("[v0] Voice transcription received:", { text, amount, category })

    const emotionResult = await detectEmotion(text)
    console.log("[v0] Detected emotion:", emotionResult)

    const emotionInfo = emotionCategories.find((e) => e.emotion === emotionResult.emotion)
    if (emotionInfo) {
      // Create temporary emotion flash
      const flashElement = document.createElement("div")
      flashElement.className = `fixed top-4 right-4 z-50 p-4 rounded-lg text-white font-medium animate-in slide-in-from-right-4 ${emotionInfo.color}`
      flashElement.innerHTML = `
        <div class="flex items-center gap-2">
          <span>Detected: ${emotionInfo.label}</span>
        </div>
      `
      document.body.appendChild(flashElement)

      // Remove after 2 seconds
      setTimeout(() => {
        flashElement.classList.add("animate-out", "slide-out-to-right-4")
        setTimeout(() => {
          document.body.removeChild(flashElement)
        }, 300)
      }, 2000)
    }

    if (text && amount && category) {
      const newTransaction = {
        id: Date.now(),
        description: text,
        amount: amount,
        category: category,
        emotion: emotionResult.emotion,
        emotionScore: emotionResult.score,
        date: new Date(),
        paymentMethod: "Credit Card",
        location: "Voice Input",
      }

      console.log("[v0] Adding expense directly from voice:", newTransaction)
      setTransactions([newTransaction, ...transactions])
      setShowVoiceRecorder(false)

      const successElement = document.createElement("div")
      successElement.className = `fixed top-16 right-4 z-50 p-4 rounded-lg bg-green-500 text-white font-medium animate-in slide-in-from-right-4`
      successElement.innerHTML = `
        <div class="flex items-center gap-2">
          <span>✓ Expense added: ${formatCurrency(amount)}</span>
        </div>
      `
      document.body.appendChild(successElement)

      setTimeout(() => {
        successElement.classList.add("animate-out", "slide-out-to-right-4")
        setTimeout(() => {
          document.body.removeChild(successElement)
        }, 300)
      }, 3000)
    } else {
      console.log("[v0] Opening form with partial voice data")
      setNewExpense({
        description: text || "",
        amount: amount?.toString() || "",
        category: category || "",
        date: new Date(),
        paymentMethod: "Credit Card",
        location: "Voice Input",
      })
      setShowVoiceRecorder(false)
      setIsAddExpenseOpen(true)
    }
  }

  const handleAddExpense = async (expense: any) => {
    const emotionResult = await detectEmotion(expense.description)

    const newTransaction = {
      id: Date.now(),
      description: expense.description,
      amount: expense.amount,
      category: expense.category,
      emotion: emotionResult.emotion,
      emotionScore: emotionResult.score,
      date: expense.date || new Date(),
      paymentMethod: expense.paymentMethod || "Credit Card",
      location: expense.location || "Manual Entry",
    }

    console.log("[v0] Adding expense from form:", newTransaction)
    setTransactions([newTransaction, ...transactions])
    setIsAddExpenseOpen(false)

    setNewExpense({
      description: "",
      amount: "",
      category: "",
      date: new Date(),
      paymentMethod: "",
      location: "",
    })
  }

  const handleEditExpense = (expense: any) => {
    setEditingExpense(expense)
    setIsEditExpenseOpen(true)
  }

  const handleDeleteLastTransaction = () => {
    if (transactions.length > 0) {
      const confirmed = confirm("Are you sure you want to delete the last transaction?")
      if (confirmed) {
        setTransactions(transactions.slice(1))
      }
    }
  }

  const handleDeleteTransaction = (id: number) => {
    const confirmed = confirm("Are you sure you want to delete this transaction?")
    if (confirmed) {
      setTransactions(transactions.filter((t) => t.id !== id))
    }
  }

  const handleUpdateExpense = (updatedExpense: any) => {
    setTransactions(transactions.map((t) => (t.id === editingExpense.id ? { ...t, ...updatedExpense } : t)))
    setIsEditExpenseOpen(false)
    setEditingExpense(null)
  }

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch =
      transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.category.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || transaction.category === selectedCategory
    const matchesEmotion = selectedEmotion === "all" || transaction.emotion === selectedEmotion
    return matchesSearch && matchesCategory && matchesEmotion
  })

  const totalExpenses = filteredTransactions.reduce((sum, transaction) => sum + transaction.amount, 0)
  const averageExpense = filteredTransactions.length > 0 ? totalExpenses / filteredTransactions.length : 0

  return (
    <div className="space-y-6">
      <div className="mood-indicator">
        {(() => {
          const emotionInfo = emotionCategories.find((e) => e.emotion === currentMood)
          const EmotionIcon = emotionInfo?.icon || Meh
          return <EmotionIcon className="w-6 h-6 text-primary" />
        })()}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold font-serif text-foreground">
            {currentMood === "joy" && "✨ Happy Expense Tracking"}
            {currentMood === "sadness" && "💙 Mindful Expense Tracking"}
            {currentMood === "anger" && "🔥 Expense Control Center"}
            {currentMood === "fear" && "⚡ Careful Expense Tracking"}
            {currentMood === "surprise" && "🎯 Dynamic Expense Tracking"}
            {currentMood === "neutral" && "📊 Expense Tracking"}
          </h1>
          <p className="text-muted-foreground mt-1">
            {currentMood === "joy" && "Celebrate your smart spending choices with emotion insights"}
            {currentMood === "sadness" && "Take care of your finances with gentle guidance"}
            {currentMood === "anger" && "Take control of your spending with powerful insights"}
            {currentMood === "fear" && "Navigate your expenses with confidence and security"}
            {currentMood === "surprise" && "Discover exciting patterns in your spending habits"}
            {currentMood === "neutral" && "Manage and analyze your spending with emotion insights"}
          </p>
        </div>
        <div className="flex items-center gap-2 mt-4 sm:mt-0">
          <Button
            variant="outline"
            onClick={() => setCurrency(currency === "USD" ? "INR" : "USD")}
            className="flex items-center gap-2"
          >
            {currency === "USD" ? <DollarSign className="w-4 h-4" /> : <IndianRupee className="w-4 h-4" />}
            {currency}
          </Button>
          <Button
            variant="outline"
            onClick={handleDeleteLastTransaction}
            className="text-red-600 hover:text-red-700 bg-transparent"
            disabled={transactions.length === 0}
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Delete Last
          </Button>
          <Button
            onClick={() => setShowVoiceRecorder(!showVoiceRecorder)}
            className={`transition-all duration-300 ${
              showVoiceRecorder
                ? "bg-accent hover:bg-accent/90"
                : "bg-gradient-to-r from-cyan-500 to-pink-500 hover:from-cyan-600 hover:to-pink-600"
            }`}
          >
            <Mic className="w-4 h-4 mr-2" />
            Voice Add
          </Button>
          <Dialog open={isAddExpenseOpen} onOpenChange={setIsAddExpenseOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Plus className="w-4 h-4 mr-2" />
                Add Expense
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Expense</DialogTitle>
                <DialogDescription>Add a new expense to your tracking system</DialogDescription>
              </DialogHeader>
              <ExpenseForm
                onSubmit={handleAddExpense}
                initialData={{
                  description: newExpense.description,
                  amount: Number.parseFloat(newExpense.amount) || undefined,
                  category: newExpense.category,
                }}
              />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="mood-transition hover:shadow-lg border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
            {currency === "USD" ? (
              <DollarSign className="h-4 w-4 text-primary" />
            ) : (
              <IndianRupee className="h-4 w-4 text-primary" />
            )}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{formatCurrency(totalExpenses)}</div>
            <p className="text-xs text-muted-foreground">{filteredTransactions.length} transactions</p>
          </CardContent>
        </Card>

        <Card className="mood-transition hover:shadow-lg border-accent/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Expense</CardTitle>
            <TrendingUp className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">{formatCurrency(averageExpense)}</div>
            <p className="text-xs text-muted-foreground">Per transaction</p>
          </CardContent>
        </Card>

        <Card className="mood-transition hover:shadow-lg border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <CalendarIcon className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{formatCurrency(3240)}</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingDown className="w-3 h-3 mr-1 text-red-500" />
              -5% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="mood-transition hover:shadow-lg border-accent/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Mood</CardTitle>
            {(() => {
              const emotionInfo = emotionCategories.find((e) => e.emotion === currentMood)
              const EmotionIcon = emotionInfo?.icon || Meh
              return <EmotionIcon className="h-4 w-4 text-accent" />
            })()}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">
              {emotionCategories.find((e) => e.emotion === currentMood)?.label.split(" ")[0] || "Neutral"}
            </div>
            <p className="text-xs text-muted-foreground">Based on recent spending</p>
          </CardContent>
        </Card>
      </div>

      <Dialog open={isEditExpenseOpen} onOpenChange={setIsEditExpenseOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Expense</DialogTitle>
            <DialogDescription>Update the expense details</DialogDescription>
          </DialogHeader>
          {editingExpense && (
            <ExpenseForm
              onSubmit={handleUpdateExpense}
              initialData={{
                description: editingExpense.description,
                amount: editingExpense.amount,
                category: editingExpense.category,
                date: editingExpense.date,
                paymentMethod: editingExpense.paymentMethod,
                location: editingExpense.location,
              }}
            />
          )}
        </DialogContent>
      </Dialog>

      {showVoiceRecorder && (
        <div className="animate-in slide-in-from-top-4">
          <VoiceRecorder onTranscription={handleVoiceTranscription} className="max-w-md mx-auto" />
        </div>
      )}

      <Tabs defaultValue="transactions" className="space-y-6">
        <TabsList>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="emotions">Emotions</TabsTrigger>
        </TabsList>

        <TabsContent value="transactions" className="space-y-6">
          <Card className="mood-transition border-primary/10">
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search transactions..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="All categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category.name} value={category.name}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={selectedEmotion} onValueChange={setSelectedEmotion}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="All emotions" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Emotions</SelectItem>
                    {emotionCategories.map((emotion) => (
                      <SelectItem key={emotion.emotion} value={emotion.emotion}>
                        {emotion.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  More Filters
                </Button>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="mood-transition border-primary/10">
            <CardHeader>
              <CardTitle className="font-serif text-primary">Recent Transactions</CardTitle>
              <CardDescription>{filteredTransactions.length} transactions found</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredTransactions.map((transaction) => {
                  const categoryInfo = categories.find((cat) => cat.name === transaction.category)
                  const emotionInfo = emotionCategories.find((e) => e.emotion === transaction.emotion)
                  const IconComponent = categoryInfo?.icon || DollarSign
                  const EmotionIcon = emotionInfo?.icon || Meh
                  return (
                    <div
                      key={transaction.id}
                      className={`flex items-center justify-between p-4 rounded-lg border hover:bg-accent/5 transition-all duration-300 mood-transition ${
                        transaction.emotion === currentMood ? "border-primary/30 bg-primary/5" : "border-border"
                      }`}
                      onClick={() => {
                        const element = document.querySelector(
                          `[data-transaction-id="${transaction.id}"]`,
                        ) as HTMLElement
                        if (element && emotionInfo) {
                          element.style.boxShadow = `0 0 20px ${emotionInfo.color.replace("bg-", "").replace("-500", "")}`
                          element.style.borderColor = emotionInfo.color.replace("bg-", "").replace("-500", "")
                          setTimeout(() => {
                            element.style.boxShadow = ""
                            element.style.borderColor = ""
                          }, 1500)
                        }
                      }}
                      data-transaction-id={transaction.id}
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`p-2 rounded-full ${categoryInfo?.color || "bg-gray-500"} text-white`}>
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-medium">{transaction.description}</p>
                          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <span>{format(transaction.date, "MMM dd, yyyy")}</span>
                            <span>•</span>
                            <span>{transaction.location}</span>
                            <span>•</span>
                            <Badge variant="secondary" className="text-xs">
                              {transaction.category}
                            </Badge>
                            <span>•</span>
                            <div className="flex items-center space-x-1">
                              <EmotionIcon className="w-3 h-3" />
                              <Badge variant="outline" className="text-xs">
                                {emotionInfo?.label || "Neutral"}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="text-right">
                          <div className="font-bold text-red-600">-{formatCurrency(transaction.amount)}</div>
                          <div className="text-xs text-muted-foreground">{transaction.paymentMethod}</div>
                        </div>
                        <div className="flex space-x-1">
                          <Button variant="ghost" size="sm" onClick={() => handleEditExpense(transaction)}>
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-red-600 hover:text-red-700"
                            onClick={() => handleDeleteTransaction(transaction.id)}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-serif">Monthly Spending Trend</CardTitle>
                <CardDescription>Your expenses over the last 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="amount"
                      stroke="hsl(var(--primary))"
                      strokeWidth={3}
                      dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-serif">Spending by Category</CardTitle>
                <CardDescription>Distribution of your expenses</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${formatCurrency(value)}`}
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="font-serif">Category Breakdown</CardTitle>
              <CardDescription>Detailed spending analysis by category</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories" className="space-y-6">
          <VoiceNotes />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => {
              const IconComponent = category.icon
              const categoryTotal = categoryData.find((c) => c.name === category.name)?.value || 0
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className={`p-3 ${category.color} rounded-xl text-white`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <div>
                        <CardTitle className="text-lg font-serif">{category.name}</CardTitle>
                        <CardDescription>{formatCurrency(categoryTotal)} this month</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Budget: {formatCurrency(1500)}</span>
                        <span>{((categoryTotal / 1500) * 100).toFixed(1)}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${category.color}`}
                          style={{ width: `${Math.min((categoryTotal / 1500) * 100, 100)}%` }}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="emotions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-serif">Emotional Spending Patterns</CardTitle>
              <CardDescription>Understand how your emotions influence your spending habits</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {emotionCategories.map((emotion) => {
                  const emotionTransactions = transactions.filter((t) => t.emotion === emotion.emotion)
                  const emotionTotal = emotionTransactions.reduce((sum, t) => sum + t.amount, 0)
                  const EmotionIcon = emotion.icon

                  return (
                    <Card key={emotion.emotion} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <div className={`p-3 ${emotion.color} rounded-xl text-white`}>
                            <EmotionIcon className="w-6 h-6" />
                          </div>
                          <div>
                            <CardTitle className="text-lg font-serif">{emotion.label}</CardTitle>
                            <CardDescription>
                              {emotionTransactions.length} transactions • {formatCurrency(emotionTotal)}
                            </CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <div className="text-sm text-muted-foreground">
                            Average:{" "}
                            {formatCurrency(
                              emotionTransactions.length > 0 ? emotionTotal / emotionTransactions.length : 0,
                            )}
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${emotion.color}`}
                              style={{
                                width: `${Math.min((emotionTotal / Math.max(totalExpenses, 1)) * 100, 100)}%`,
                              }}
                            />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-serif">Emotion Insights</CardTitle>
              <CardDescription>AI-powered analysis of your spending emotions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-muted/50 rounded-lg">
                  <h4 className="font-medium mb-2">💡 Spending Insights</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Your happiest purchases are typically in Food & Dining</li>
                    <li>• Stress spending often occurs with Transportation expenses</li>
                    <li>• Consider setting alerts for high-emotion spending patterns</li>
                    <li>• Routine spending shows the most balanced emotional state</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
