import type React from "react"
import { useState } from "react"
import { useLocation } from "wouter"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CreditCard, ChevronLeft, CheckCircle2, Eye, EyeOff } from "lucide-react"

const qatariBanks = [
  { value: "qnb", label: "بنك قطر الوطني (QNB)" },
  { value: "doha", label: "بنك الدوحة (Doha Bank)" },
  { value: "cbq", label: "بنك قطر التجاري (CBQ)" },
  { value: "qib", label: "بنك قطر الإسلامي (QIB)" },
  { value: "rayan", label: "مصرف الريان (Masraf Al Rayan)" },
  { value: "ahli", label: "مصرف أهلي (Ahli Bank)" },
  { value: "qiib", label: "البنك الإسلامي الدولي القطري (QIIB)" },
  { value: "ibq", label: "البنك الدولي القطري (IBQ)" },
]

export default function BankLoginPage() {
  const [, setLocation] = useLocation()
  const [step, setStep] = useState<"login" | "verify">("login")
  const [bankName, setBankName] = useState("")
  const [loginUsername, setLoginUsername] = useState("")
  const [loginPassword, setLoginPassword] = useState("")
  const [verificationCode, setVerificationCode] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [verified, setVerified] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleBankLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!bankName || !loginUsername || !loginPassword) {
      setError("من فضلك أكمل جميع الحقول")
      return
    }
    
    setError("")
    setLoading(true)
    
    setTimeout(() => {
      setLoading(false)
      setStep("verify")
    }, 2000)
  }

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!verificationCode || verificationCode.length !== 6) {
      setError("من فضلك أدخل رمز التحقق المكون من 6 أرقام")
      return
    }

    setError("")
    setLoading(true)
    
    setTimeout(() => {
      setLoading(false)
      setVerified(true)
      setTimeout(() => {
        const refNumber = localStorage.getItem("referenceNumber") || "APP-PENDING"
        setLocation(`/confirmation/${refNumber}`)
      }, 1500)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#8A1538] to-[#6a0f2a] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {!verified ? (
          <Card className="border-0 shadow-2xl rounded-3xl overflow-hidden">
            <div className="bg-gradient-to-r from-[#8A1538] to-[#6a0f2a] p-6 text-white">
              <button 
                onClick={() => setLocation("/phone-verification")}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors inline-block"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="text-center mt-4">
                <div className="w-12 h-12 bg-white rounded-2xl mx-auto mb-4 flex items-center justify-center">
                  <CreditCard className="h-6 w-6 text-[#8A1538]" />
                </div>
                <h1 className="text-xl font-bold">تحديث بيانات البنك</h1>
                <p className="text-sm text-white/80 mt-2">
                  {step === "login" 
                    ? "تسجيل الدخول الآمن لحسابك البنكي" 
                    : "تحقق من هويتك"}
                </p>
              </div>
            </div>

            <div className="p-8">
              {step === "login" ? (
                <form onSubmit={handleBankLogin} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">اختر بنكك</label>
                    <Select value={bankName} onValueChange={setBankName}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="اختر البنك" />
                      </SelectTrigger>
                      <SelectContent>
                        {qatariBanks.map((bank) => (
                          <SelectItem key={bank.value} value={bank.value}>
                            {bank.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">اسم المستخدم (عبر الإنترنت)</label>
                    <Input
                      type="text"
                      placeholder="أدخل اسم المستخدم"
                      value={loginUsername}
                      onChange={(e) => setLoginUsername(e.target.value)}
                      className="h-12 text-base rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">كلمة المرور</label>
                    <div className="relative">
                      <Input
                        type={showPassword ? "text" : "password"}
                        placeholder="أدخل كلمة المرور"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        className="h-12 text-base rounded-xl pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>

                  <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900 p-3 rounded-lg text-xs text-blue-600 dark:text-blue-400">
                    🔒 اتصالك محمي بشهادة SSL الموثقة. لن نحفظ كلمة المرور الخاصة بك.
                  </div>

                  {error && (
                    <div className="p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 rounded-lg text-sm text-red-600 dark:text-red-400">
                      {error}
                    </div>
                  )}

                  <Button 
                    type="submit" 
                    className="w-full h-12 bg-[#8A1538] hover:bg-[#8A1538]/90 rounded-xl font-semibold"
                    disabled={loading}
                  >
                    {loading ? "جاري المعالجة..." : "تسجيل الدخول"}
                  </Button>
                </form>
              ) : (
                <form onSubmit={handleVerifyCode} className="space-y-4">
                  <p className="text-sm text-muted-foreground text-center">
                    تم إرسال رمز التحقق إلى جوالك المسجل لدى البنك
                  </p>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">رمز التحقق من البنك</label>
                    <Input
                      type="text"
                      placeholder="000000"
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                      maxLength={6}
                      className="h-12 text-2xl text-center font-mono rounded-xl"
                      inputMode="numeric"
                    />
                  </div>

                  {error && (
                    <div className="p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 rounded-lg text-sm text-red-600 dark:text-red-400">
                      {error}
                    </div>
                  )}

                  <Button 
                    type="submit" 
                    className="w-full h-12 bg-[#8A1538] hover:bg-[#8A1538]/90 rounded-xl font-semibold"
                    disabled={loading}
                  >
                    {loading ? "جاري التحقق..." : "تأكيد رمز التحقق"}
                  </Button>

                  <Button 
                    type="button"
                    variant="outline"
                    className="w-full h-12 rounded-xl"
                    onClick={() => setStep("login")}
                  >
                    تعديل البيانات
                  </Button>
                </form>
              )}

              <div className="mt-6 text-center text-xs text-muted-foreground">
                <svg className="w-4 h-4 mx-auto mb-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                هذه الصفحة آمنة وموثقة
              </div>
            </div>
          </Card>
        ) : (
          <Card className="border-0 shadow-2xl rounded-3xl overflow-hidden">
            <div className="p-8 text-center">
              <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full mx-auto mb-4 flex items-center justify-center">
                <CheckCircle2 className="h-10 w-10 text-green-600 dark:text-green-400" />
              </div>
              <h2 className="text-2xl font-bold mb-2">تم التحقق بنجاح</h2>
              <p className="text-muted-foreground mb-6">تم تحديث بيانات البنك بنجاح</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
