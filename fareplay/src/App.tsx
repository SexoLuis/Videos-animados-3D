import type { ReactNode } from 'react';
import { BrowserRouter, HashRouter, Navigate, Route, Routes } from 'react-router-dom';

// The single-file preview has no server routing, so it keeps the route in the URL hash.
const Router = import.meta.env.VITE_TARGET === 'artifact' ? HashRouter : BrowserRouter;
import type { Role } from './services/types';
import { useSession } from './state/session';
import { LogoMark } from './components/Logo';
import { Account } from './screens/shared/Account';
import { SignIn } from './screens/shared/SignIn';
import { Welcome } from './screens/shared/Welcome';
import { RiderHome } from './screens/rider/RiderHome';
import { Search } from './screens/rider/Search';
import { Confirm } from './screens/rider/Confirm';
import { ActiveRide } from './screens/rider/ActiveRide';
import { Activity, RideDetail } from './screens/rider/Activity';
import { Wallet } from './screens/rider/Wallet';
import { Onboarding } from './screens/driver/Onboarding';
import { DriverHome } from './screens/driver/DriverHome';
import { DriverTrip } from './screens/driver/DriverTrip';
import { Earnings } from './screens/driver/Earnings';

function Require({ role, children }: { role?: Role; children: ReactNode }) {
  const { user, ready } = useSession();
  if (!ready) return <Splash />;
  if (!user) return <Navigate to="/" replace />;
  if (role && user.role !== role) return <Navigate to={user.role === 'rider' ? '/rider' : '/driver'} replace />;
  return <>{children}</>;
}

function Splash() {
  return <div className="splash"><LogoMark size={64} /></div>;
}

function Home() {
  const { user, ready } = useSession();
  if (!ready) return <Splash />;
  if (user) return <Navigate to={user.role === 'rider' ? '/rider' : '/driver'} replace />;
  return <Welcome />;
}

export function App() {
  return (
      <Router>
        <div className="app">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/account" element={<Require><Account /></Require>} />

            <Route path="/rider" element={<Require role="rider"><RiderHome /></Require>} />
            <Route path="/rider/search" element={<Require role="rider"><Search /></Require>} />
            <Route path="/rider/confirm" element={<Require role="rider"><Confirm /></Require>} />
            <Route path="/rider/ride/:id" element={<Require role="rider"><ActiveRide /></Require>} />
            <Route path="/rider/activity" element={<Require role="rider"><Activity /></Require>} />
            <Route path="/rider/activity/:id" element={<Require role="rider"><RideDetail /></Require>} />
            <Route path="/rider/wallet" element={<Require role="rider"><Wallet /></Require>} />

            <Route path="/driver/onboarding" element={<Require role="driver"><Onboarding /></Require>} />
            <Route path="/driver" element={<Require role="driver"><DriverHome /></Require>} />
            <Route path="/driver/trip/:id" element={<Require role="driver"><DriverTrip /></Require>} />
            <Route path="/driver/earnings" element={<Require role="driver"><Earnings /></Require>} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
  );
}
