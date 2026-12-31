import { Link } from 'react-router-dom';
import { ArrowLeft, Compass, Gift } from 'lucide-react';
import { usePageTitle } from '@/lib/seo';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <div className="grid min-h-[70vh] place-items-center px-4">
      <div className="glass max-w-md rounded-3xl p-10 text-center">
        <span className="font-script text-6xl text-blush-300">Oops</span>
        <h1 className="font-display mt-4 text-3xl font-semibold">This page wandered off</h1>
        <p className="mt-3 text-white/55">
          The page you are looking for does not exist — but a wonderful surprise is only a couple
          of taps away.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn-primary">
            <ArrowLeft className="h-4 w-4" /> Back home
          </Link>
          <Link to="/explore" className="btn btn-ghost">
            <Compass className="h-4 w-4" /> Explore gifts
          </Link>
        </div>
        <p className="mt-6 flex items-center justify-center gap-2 text-xs text-white/35">
          <Gift className="h-3.5 w-3.5" /> Looking for a gift you received? Check the link your
          sender shared.
        </p>
      </div>
    </div>
  );
}
