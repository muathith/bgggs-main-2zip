import { useState } from "react"
import { useLocation, Link } from "wouter"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/theme-toggle"
import { Shield, Search, CheckCircle2, Clock, AlertCircle, Home, ArrowLeft } from "lucide-react"
import { useQuery } from "@tanstack/react-query"

const statusConfig = {
  draft: {
    label: "مسودة",
    color: "bg-gray-100 dark:bg-gray-900/30 text-gray-600 dark:text-gray-400",
    icon: "📝",
    description: "الطلب لم يتم إرساله بعد"
  },
  submitted: {
    label: "تم الإرسال",
    color: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
    icon: "✅",
    description: "تم استقبال طلبك بنجاح"
  },
  processing: {
    label: "قيد المعالجة",
    color: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400",
    icon: "⏳",
    description: "فريقنا يقوم بمراجعة طلبك"
  },
  approved: {
    label: "موافق عليه",
    color: "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400",
    icon: "🎉",
    description: "تمت الموافقة على طلبك"
  },
  rejected: {
    label: "مرفوض",
    color: "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400",
    icon: "❌",
    description: "للأسف لم يتم الموافقة على طلبك"
  }
}

const timelineSteps = [
  {
    status: "submitted",
    title: "تم الإرسال",
    description: "تم استقبال طلبك بنجاح",
    duration: "فوري"
  },
  {
    status: "processing",
    title: "قيد المعالجة",
    description: "يتم التحقق من وثائقك",
    duration: "1-2 أسابيع"
  },
  {
    status: "approved",
    title: "موافق عليه",
    description: "تمت الموافقة على طلبك",
    duration: "1-2 أسابيع"
  }
]

interface Application {
  referenceNumber: string
  status: string
  applicationType: string
  paymentStatus: string
  personalInfo: {
    firstName: string
    lastName: string
  }
}

export default function TrackPage() {
  const [, setLocation] = useLocation()
  const [refNumber, setRefNumber] = useState("")
  const [searched, setSearched] = useState(false)

  const { data: application, isLoading, error } = useQuery<Application>({
    queryKey: ["application", refNumber],
    queryFn: async () => {
      const res = await fetch(`/api/applications/${refNumber}`)
      if (!res.ok) throw new Error("Application not found")
      return res.json()
    },
    enabled: searched && !!refNumber,
    staleTime: Infinity,
  })

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (refNumber.trim()) {
      setSearched(true)
    }
  }

  const statusInfo = application ? statusConfig[application.status as keyof typeof statusConfig] : null
  const isCompleted = application && (application.status === "approved" || application.status === "rejected")

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-md bg-primary/10">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-base font-semibold">تتبع الطلبات</h1>
              <p className="text-xs text-muted-foreground">
                تحقق من حالة طلبك
              </p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8 space-y-8">
        {!searched ? (
          <Card className="border-2 border-dashed">
            <CardContent className="py-12">
              <form onSubmit={handleSearch} className="space-y-4 max-w-md mx-auto">
                <div className="text-center space-y-2 mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
                    <Search className="h-8 w-8 text-primary" />
                  </div>
                  <h2 className="text-2xl font-semibold">تتبع طلبك</h2>
                  <p className="text-muted-foreground">
                    أدخل رقم الطلب المرجعي الذي تلقيته عند الإرسال
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">رقم الطلب المرجعي</label>
                  <Input
                    type="text"
                    placeholder="APP-XXXXXXXX"
                    value={refNumber}
                    onChange={(e) => setRefNumber(e.target.value.toUpperCase())}
                    className="h-12 text-base rounded-xl"
                    dir="ltr"
                  />
                  <p className="text-xs text-muted-foreground">
                    يمكنك العثور على هذا الرقم في رسالة التأكيد
                  </p>
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 bg-primary hover:bg-primary/90 rounded-xl font-semibold"
                  disabled={!refNumber.trim()}
                >
                  <Search className="h-4 w-4 mr-2" />
                  البحث عن الطلب
                </Button>
              </form>
            </CardContent>
          </Card>
        ) : null}

        {searched && isLoading && (
          <Card>
            <CardContent className="py-12">
              <div className="text-center space-y-4">
                <div className="inline-flex items-center justify-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
                <p className="text-muted-foreground">جاري البحث عن الطلب...</p>
              </div>
            </CardContent>
          </Card>
        )}

        {searched && error && (
          <Card className="border-red-200 dark:border-red-900">
            <CardContent className="py-12">
              <div className="text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30">
                  <AlertCircle className="h-8 w-8 text-red-600 dark:text-red-400" />
                </div>
                <h3 className="text-lg font-semibold">الطلب غير موجود</h3>
                <p className="text-muted-foreground">
                  تأكد من الرقم المرجعي وحاول مرة أخرى
                </p>
                <Button
                  onClick={() => {
                    setSearched(false)
                    setRefNumber("")
                  }}
                  variant="outline"
                  className="rounded-xl"
                >
                  بحث جديد
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {searched && application && (
          <>
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl mb-2">
                      {application.personalInfo.firstName} {application.personalInfo.lastName}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      رقم الطلب: <span className="font-mono font-semibold">{application.referenceNumber}</span>
                    </p>
                  </div>
                  <Badge className={`${statusInfo?.color} text-base px-4 py-2`}>
                    {statusInfo?.icon} {statusInfo?.label}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">نوع الطلب</p>
                    <p className="font-semibold">
                      {application.applicationType === "passport" ? "جواز سفر" : "بطاقة هوية"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">حالة الدفع</p>
                    <p className="font-semibold">
                      {application.paymentStatus === "paid" ? "✅ تم الدفع" : "⏳ في الانتظار"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  مراحل المعالجة
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {timelineSteps.map((step, index) => {
                    const isActive = application.status === step.status
                    const isCompleted = timelineSteps.findIndex(s => s.status === application.status) > index
                    const statusOrder = ["submitted", "processing", "approved", "rejected"]
                    const currentIndex = statusOrder.indexOf(application.status)
                    const stepIndex = statusOrder.indexOf(step.status)
                    const isDone = stepIndex <= currentIndex && application.status !== "rejected"

                    return (
                      <div key={step.status} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div
                            className={`
                              flex items-center justify-center w-10 h-10 rounded-full font-bold text-sm
                              ${isDone
                                ? "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400"
                                : isActive
                                ? "bg-primary/10 text-primary animate-pulse"
                                : "bg-muted text-muted-foreground"
                              }
                            `}
                          >
                            {isDone ? "✓" : step.status === "processing" ? "⏳" : "•"}
                          </div>
                          {index < timelineSteps.length - 1 && (
                            <div className={`w-0.5 h-16 mt-2 ${isDone ? "bg-green-200 dark:bg-green-900/50" : "bg-muted"}`} />
                          )}
                        </div>
                        <div className="flex-1 pb-4">
                          <div>
                            <h4 className={`font-semibold ${isActive ? "text-primary" : ""}`}>
                              {step.title}
                            </h4>
                            <p className="text-sm text-muted-foreground mt-1">
                              {step.description}
                            </p>
                            {isActive && (
                              <p className="text-xs text-muted-foreground mt-2">
                                ⏱️ المدة المتوقعة: {step.duration}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {isCompleted && (
              <Card className="bg-muted/50">
                <CardContent className="py-6">
                  <div className="text-center space-y-2">
                    {application.status === "approved" ? (
                      <>
                        <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-400 mx-auto" />
                        <p className="font-semibold text-lg">تم الموافقة على طلبك! 🎉</p>
                        <p className="text-sm text-muted-foreground">
                          يمكنك الآن جمع وثيقتك من المكتب الرسمي أو انتظار التسليم
                        </p>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="h-8 w-8 text-red-600 dark:text-red-400 mx-auto" />
                        <p className="font-semibold text-lg">للأسف تم رفض طلبك</p>
                        <p className="text-sm text-muted-foreground">
                          يرجى التواصل مع خدمة العملاء للمزيد من التفاصيل
                        </p>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </>
        )}

        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/">
            <Button variant="outline" className="rounded-xl">
              <Home className="h-4 w-4 mr-2" />
              الصفحة الرئيسية
            </Button>
          </Link>
          {searched && (
            <Button
              onClick={() => {
                setSearched(false)
                setRefNumber("")
              }}
              className="rounded-xl bg-primary hover:bg-primary/90"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              بحث آخر
            </Button>
          )}
        </div>
      </main>
    </div>
  )
}
