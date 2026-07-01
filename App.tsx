import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Landing from "@/pages/landing";
import Feed from "@/pages/feed";
import Login from "@/pages/login";
import Register from "@/pages/register";
import Explore from "@/pages/explore";
import Profile from "@/pages/profile";
import Reels from "@/pages/reels";
import Messages from "@/pages/messages";
import CreatorDashboard from "@/pages/creator-dashboard";
import Communities from "@/pages/communities";
import Settings from "@/pages/settings";
import Notifications from "@/pages/notifications";
import ForgotPassword from "@/pages/forgot-password";
import Search from "@/pages/search";
import Create from "@/pages/create";
import ProfileEdit from "@/pages/profile-edit";
import Saved from "@/pages/saved";
import Marketplace from "@/pages/marketplace";
import Events from "@/pages/events";
import Stories from "@/pages/stories";
import Collections from "@/pages/collections";
import Help from "@/pages/help";
import About from "@/pages/about";
import Privacy from "@/pages/privacy";
import GenericPage from "@/pages/generic";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/forgot-password" component={ForgotPassword} />
      
      <Route path="/feed" component={Feed} />
      <Route path="/explore" component={Explore} />
      <Route path="/reels" component={Reels} />
      <Route path="/stories" component={Stories} />
      <Route path="/messages" component={Messages} />
      <Route path="/notifications" component={Notifications} />
      <Route path="/search" component={Search} />
      <Route path="/create" component={Create} />
      <Route path="/profile" component={Profile} />
      <Route path="/profile/edit" component={ProfileEdit} />
      <Route path="/settings" component={Settings} />
      
      <Route path="/saved" component={Saved} />
      <Route path="/bookmarks" component={Saved} />
      <Route path="/collections" component={Collections} />
      <Route path="/marketplace" component={Marketplace} />
      <Route path="/communities" component={Communities} />
      <Route path="/events" component={Events} />
      <Route path="/creator-dashboard" component={CreatorDashboard} />
      
      <Route path="/help" component={Help} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/about" component={About} />

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
