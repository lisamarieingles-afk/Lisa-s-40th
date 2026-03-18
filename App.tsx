import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { Navbar } from "@/components/Navbar";
import Home from "@/pages/Home";
import Rsvp from "@/pages/Rsvp";
import Songs from "@/pages/Songs";
import Admin from "@/pages/Admin";
import Venue from "@/pages/Venue";
import Entertainment from "@/pages/Entertainment";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/rsvp" component={Rsvp} />
      <Route path="/songs" component={Songs} />
      <Route path="/venue" component={Venue} />
      <Route path="/entertainment" component={Entertainment} />
      <Route path="/admin" component={Admin} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          
          {/* Global Background Elements */}
          <div className="stars" />
          <div className="retro-grid" />
          
          <div className="min-h-screen flex flex-col relative z-0">
            <Navbar />
            <main className="flex-grow">
              <Router />
            </main>
          </div>
          
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
