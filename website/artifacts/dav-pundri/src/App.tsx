import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SplashScreen from "@/components/layout/SplashScreen";
import PageTransition from "@/components/layout/PageTransition";
import TourAgent from "@/components/layout/TourAgent";
import AnnouncementTicker from "@/components/layout/AnnouncementTicker";

import Home from "@/pages/Home";
import About from "@/pages/About";
import Academics from "@/pages/Academics";
import Admission from "@/pages/Admission";
import Infrastructure from "@/pages/Infrastructure";
import Faculty from "@/pages/Faculty";
import Achievements from "@/pages/Achievements";
import Gallery from "@/pages/Gallery";
import Notices from "@/pages/Notices";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Header />
      <AnnouncementTicker />
      <main className="flex-1">
        <PageTransition>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/about" component={About} />
            <Route path="/academics" component={Academics} />
            <Route path="/admission" component={Admission} />
            <Route path="/infrastructure" component={Infrastructure} />
            <Route path="/faculty" component={Faculty} />
            <Route path="/achievements" component={Achievements} />
            <Route path="/gallery" component={Gallery} />
            <Route path="/notices" component={Notices} />
            <Route path="/contact" component={Contact} />
            <Route component={NotFound} />
          </Switch>
        </PageTransition>
      </main>
      <Footer />
      <TourAgent />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SplashScreen />
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
