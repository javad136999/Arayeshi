import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Account from "./pages/Account";
import Dashboard from "./pages/Dashboard";
import { CartDrawer, PageShell } from "./components/storefront";
import { StoreProvider } from "./lib/store";
import { CatalogProvider } from "./lib/catalog";
import { useState } from "react";

function StorefrontRouter({ onCart }: { onCart: () => void }) {
  return <PageShell onCart={onCart}><Switch><Route path="/" component={Home} /><Route path="/shop" component={Shop} /><Route path="/product/:id" component={ProductDetail} /><Route path="/account" component={Account} /><Route path="/404" component={NotFound} /><Route component={NotFound} /></Switch></PageShell>;
}

function App() {
  const [cartOpen, setCartOpen] = useState(false);
  return <ErrorBoundary><ThemeProvider defaultTheme="light"><TooltipProvider><CatalogProvider><StoreProvider><Toaster /><Switch><Route path="/dashboard" component={Dashboard} /><Route><StorefrontRouter onCart={() => setCartOpen(true)} /></Route></Switch><CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} /></StoreProvider></CatalogProvider></TooltipProvider></ThemeProvider></ErrorBoundary>;
}

export default App;
