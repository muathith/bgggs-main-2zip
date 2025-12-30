import type React from "react"
import { useState } from "react"
import { useLocation } from "wouter"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Smartphone, ChevronLeft, CheckCircle2 } from "lucide-react"

export default function PhoneVerificationPage() {
  const [, setLocation] = useLocation()
  const [step, setStep] = useState<"setup" | "verify">("setup")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [networkOperator, setNetworkOperator] = useState("")
  const [verificationCode, setVerificationCode] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [verified, setVerified] = useState(false)

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!phoneNumber || !networkOperator) {
      setError("من فضلك أدخل رقم الهاتف واختر المشغل")
      return
    }
    
    setError("")
    setLoading(true)
    
    setTimeout(() => {
      setLoading(false)
      setStep("verify")
    }, 1500)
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
        setLocation("/bank-login")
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
                onClick={() => setLocation("/pay")}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors inline-block"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="text-center mt-4">
                <div className="w-12 h-12 bg-white rounded-2xl mx-auto mb-4 flex items-center justify-center">
                  <Smartphone className="h-6 w-6 text-[#8A1538]" />
                </div>
                <h1 className="text-xl font-bold">تحديث بيانات الهاتف</h1>
                <p className="text-sm text-white/80 mt-2">
                  {step === "setup" 
                    ? "من فضلك أدخل رقم هاتفك وتحقق منه" 
                    : "أدخل رمز التحقق المرسل لك"}
                </p>
              </div>
            </div>

            <div className="p-8">
              {step === "setup" ? (
                <form onSubmit={handlePhoneSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">رقم الهاتف في قطر</label>
                    <Input
                      type="tel"
                      placeholder="5055xxxx"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 8))}
                      className="h-12 text-base rounded-xl"
                      dir="rtl"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">مشغل الشبكة</label>
                    <Select value={networkOperator} onValueChange={setNetworkOperator}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="اختر مشغل الشبكة" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="vodafone">فودافون - Vodafone</SelectItem>
                        <SelectItem value="ooredoo">أوريدو - Ooredoo</SelectItem>
                        <SelectItem value="qtc">اتصالات قطر - QTC</SelectItem>
                        <SelectItem value="other">آخر</SelectItem>
                      </SelectContent>
                    </Select>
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
                    {loading ? "جاري الإرسال..." : "إرسال رمز التحقق"}
                  </Button>
                </form>
              ) : (
                <form onSubmit={handleVerifyCode} className="space-y-4">
                  <p className="text-sm text-muted-foreground text-center">
                    تم إرسال رمز التحقق برسالة نصية إلى رقمك
                  </p>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">رمز التحقق</label>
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
                    onClick={() => setStep("setup")}
                  >
                    تعديل الرقم
                  </Button>
                </form>
              )}

              <div className="mt-6 text-center text-xs text-muted-foreground">
                <svg className="w-4 h-4 mx-auto mb-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                بيانتك محمية بأعلى مستويات الأمان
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
              <p className="text-muted-foreground mb-6">سيتم نقلك إلى صفحة تحديث بيانات البنك</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
