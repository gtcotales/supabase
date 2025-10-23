import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import PublicPage from './pages/PublicPage';
import PrivatePage from './pages/PrivatePage';

function App() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  return (
    // We add the global background color and min-height here
    <div className="App bg-slate-50 min-h-screen">
      {!session ? <PublicPage /> : <PrivatePage session={session} />}
    </div>
  );
}

export default App;