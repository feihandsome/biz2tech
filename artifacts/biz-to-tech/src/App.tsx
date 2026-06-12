import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import BizList from "@/pages/BizList";
import BizDetail from "@/pages/BizDetail";
import TechList from "@/pages/TechList";
import TechDetail from "@/pages/TechDetail";
import Schema from "@/pages/Schema";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={BizList} />
      <Route path="/biz/:id" component={BizDetail} />
      <Route path="/tech-list" component={TechList} />
      <Route path="/tech/:id" component={TechDetail} />
      <Route path="/schema" component={Schema} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL?.replace(/\/$/, "") || ""}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
