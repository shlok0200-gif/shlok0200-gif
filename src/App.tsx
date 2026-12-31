import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar, Footer } from './components/Shell';
import { ScrollToTop } from './lib/seo';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Pricing from './pages/Pricing';
import CreatePage from './pages/Create';
import Dashboard from './pages/Dashboard';
import GiftView from './pages/GiftView';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/create" element={<CreatePage />} />
            <Route path="/edit/:id" element={<CreatePage editMode />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/g/:slug" element={<GiftView />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
