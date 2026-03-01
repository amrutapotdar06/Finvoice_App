"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Calculator,
  Plus,
  Edit,
  Trash2,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Coffee,
  Car,
  ShoppingBag,
  Home,
  Zap,
  CreditCard,
  DollarSign,
  Target,
  Calendar,
} from "lucide-react"
import {
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts"

const budgetCategories = [
  {
    id: 1,
    name: "Food & Dining",
    icon: Coffee,
    color: "bg-orange-500",
    budget: 800,
    spent: 650,
    remaining: 150,
    transactions: 23,
  },
  {
    id: 2,
    name: "Transportation",
    icon: Car,
    color: "bg-blue-500",
    budget: 400,
    spent: 380,
    remaining: 20,
    transactions: 12,
  },
  {
    id: 3,
    name: "Shopping",
    icon: ShoppingBag,
    color: "bg-purple-500",
    budget: 600,
    spent: 720,
    remaining: -120,
    transactions: 18,
  },
  {
    id: 4,
    name: "Bills & Utilities",
    icon: Zap,
    color: "bg-yellow-500",
    budget: 500,
    spent: 485,
    remaining: 15,
    transactions: 8,
  },
  {
    id: 5,
    name: "Housing",
    icon: Home,
    color: "bg-green-500",
    budget: 1200,
    spent: 1200,
    remaining: 0,
    transactions: 3,
  },
  {
    id: 6,
    name: "Healthcare",
    icon: CreditCard,
    color: "bg-red-500",
    budget: 300,
    spent: 150,
    remaining: 150,
    transactions: 5,
  },
  {
    id: 7,
    name: "Entertainment",
    icon: Coffee,
    color: "bg-pink-500",
    budget: 250,
    spent: 180,
    remaining: 70,
    transactions: 15,
  },
  {
    id: 8,
    name: "Birthday & Gifts",
    icon: Target,
    color: "bg-indigo-500",
    budget: 200,
    spent: 120,
    remaining: 80,
    transactions: 4,
  },
  {
    id: 9,
    name: "Movies & Shows",
    icon: Calendar,
    color: "bg-teal-500",
    budget: 100,
    spent: 45,
    remaining: 55,
    transactions: 6,
  },
  {
    id: 10,
    name: "Travel",
    icon: Car,
    color: "bg-cyan-500",
    budget: 500,
    spent: 0,
    remaining: 500,
    transactions: 0,
  },
]

const monthlyBudgetData = [
  { month: "Jan", budget: 4000, spent: 3800 },
  { month: "Feb", budget: 4000, spent: 4200 },
  { month: "Mar", budget: 4200, spent: 3900 },
  { month: "Apr", budget: 4200, spent: 4100 },
  { month: "May", budget: 4000, spent: 3750 },
  { month: "Jun", budget: 4000, spent: 3930 },
]

const formatINR = (amount: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount)

export default function BudgetPage() {
  const [budgets, setBudgets] = useState(budgetCategories)
  const [isAddBudgetOpen, setIsAddBudgetOpen] = useState(false)
  const [newBudget, setNewBudget] = useState({ name: "", amount: "", category: "" })

  const totalBudget = budgets.reduce((sum, budget) => sum + budget.budget, 0)
  const totalSpent = budgets.reduce((sum, budget) => sum + budget.spent, 0)
  const totalRemaining = totalBudget - totalSpent

  const getBudgetStatus = (spent: number, budget: number) => {
    const percentage = (spent / budget) * 100
    if (percentage >= 100) return { status: "over", color: "text-red-600", icon: AlertTriangle }
    if (percentage >= 80) return { status: "warning", color: "text-yellow-600", icon: AlertTriangle }
    return { status: "good", color: "text-green-600", icon: CheckCircle }
  }

  const pieData = budgets.map((budget) => ({
    name: budget.name,
    value: budget.spent,
    color: budget.color.replace("bg-", "#").replace("-500", ""),
  }))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold font-serif text-foreground">Budget Planning</h1>
          <p className="text-muted-foreground mt-1">Track and manage your spending limits</p>
        </div>
        <Dialog open={isAddBudgetOpen} onOpenChange={setIsAddBudgetOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-cyan-500 to-pink-500 hover:from-cyan-600 hover:to-pink-600">
              <Plus className="w-4 h-4 mr-2" />
              Add Budget
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Budget</DialogTitle>
              <DialogDescription>Set a spending limit for a category</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="budget-name">Category Name</Label>
                <Input
                  id="budget-name"
                  placeholder="e.g., Groceries"
                  value={newBudget.name}
                  onChange={(e) => setNewBudget({ ...newBudget, name: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="budget-amount">Monthly Budget</Label>
                <Input
                  id="budget-amount"
                  type="number"
                  placeholder="0.00"
                  value={newBudget.amount}
                  onChange={(e) => setNewBudget({ ...newBudget, amount: e.target.value })}
                />
              </div>
              <Button className="w-full">Create Budget</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Budget Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Budget</CardTitle>
            <Calculator className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{formatINR(totalBudget)}</div>
            <p className="text-xs text-muted-foreground">Monthly allocation</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">{formatINR(totalSpent)}</div>
            <p className="text-xs text-muted-foreground">{((totalSpent / totalBudget) * 100).toFixed(1)}% of budget</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Remaining</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${totalRemaining >= 0 ? "text-green-600" : "text-red-600"}`}>
              {formatINR(Math.abs(totalRemaining))}
            </div>
            <p className="text-xs text-muted-foreground">{totalRemaining >= 0 ? "Under budget" : "Over budget"}</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="categories" className="space-y-6">
        <TabsList>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="categories" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {budgets.map((budget) => {
              const IconComponent = budget.icon
              const percentage = (budget.spent / budget.budget) * 100
              const status = getBudgetStatus(budget.spent, budget.budget)
              const StatusIcon = status.icon

              return (
                <Card key={budget.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`p-3 ${budget.color} rounded-xl text-white`}>
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <div>
                          <CardTitle className="text-lg font-serif">{budget.name}</CardTitle>
                          <CardDescription>{budget.transactions} transactions</CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <StatusIcon className={`w-5 h-5 ${status.color}`} />
                        <div className="flex space-x-1">
                          <Button variant="ghost" size="sm">
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-600">
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-2xl font-bold">{formatINR(budget.spent)}</span>
                        <span className="text-sm text-muted-foreground">of {formatINR(budget.budget)}</span>
                      </div>
                      <Progress value={Math.min(percentage, 100)} className="h-2" />
                      <div className="flex justify-between text-sm">
                        <span className={budget.remaining >= 0 ? "text-green-600" : "text-red-600"}>
                          {budget.remaining >= 0
                            ? `${formatINR(budget.remaining)} left`
                            : `${formatINR(Math.abs(budget.remaining))} over`}
                        </span>
                        <span className="text-muted-foreground">{percentage.toFixed(1)}%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-serif">Budget vs Spending</CardTitle>
                <CardDescription>Monthly comparison over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlyBudgetData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="budget" fill="hsl(var(--primary))" name="Budget" />
                    <Bar dataKey="spent" fill="hsl(var(--accent))" name="Spent" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-serif">Spending Distribution</CardTitle>
                <CardDescription>Where your money goes</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsPieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${formatINR(value)}`}
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-serif">Budget History</CardTitle>
              <CardDescription>Track your budget performance over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {monthlyBudgetData.map((month, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">{month.month} 2024</p>
                      <p className="text-sm text-muted-foreground">
                        Budget: {formatINR(month.budget)} • Spent: {formatINR(month.spent)}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={month.spent > month.budget ? "destructive" : "secondary"}>
                        {month.spent > month.budget ? "Over" : "Under"} Budget
                      </Badge>
                      {month.spent > month.budget ? (
                        <TrendingUp className="w-4 h-4 text-red-500" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-green-500" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
