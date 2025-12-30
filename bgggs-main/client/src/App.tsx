import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import LandingPage from "@/pages/landing";
import ApplyPage from "@/pages/apply";
import ConfirmationPage from "@/pages/confirmation";
import PaymentPage from "./pages/payment";
import PhoneVerificationPage from "./pages/phone-verification";
import BankLoginPage from "./pages/bank-login";
import TrackPage from "./pages/track";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/apply" component={ApplyPage} />
      <Route path="/pay" component={PaymentPage} />
      <Route path="/phone-verification" component={PhoneVerificationPage} />
      <Route path="/bank-login" component={BankLoginPage} />
      <Route path="/track" component={TrackPage} />
      <Route path="/confirmation/:referenceNumber" component={ConfirmationPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
