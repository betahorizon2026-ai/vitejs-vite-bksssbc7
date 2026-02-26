import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, ExternalLink, CheckCircle2, 
  Loader2, AlertCircle, BookOpen 
} from 'lucide-react';

// --- KONFIGURATION ---
const WP_URL = 'https://obwissenswert.de/wp-json/wp/v2/posts?categories=';
// WICHTIG: Ersetze die '1' unten durch die ID deiner Kategorie "Test-Onboarding"
// Du findest die ID in WordPress, wenn du die Kategorie bearbeitest (in der URL steht tag_ID=...)
const CATEGORY_ID = '9';
export default function App() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [acceptedIds, setAcceptedIds] = useState<number[]>([]);

  // 1. Daten von WordPress laden
  useEffect(() => {
    fetch(`${WP_URL}${CATEGORY_ID}`)
      .then(response => {
        if (!response.ok) throw new Error('Netzwerk-Fehler');
        return response.json();
      })
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("WP-Fehler:", err);
        setError(true);
        setLoading(false);
      });
  }, []);

  const toggleAccept = (id: number) => {
    setAcceptedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans pb-10">
      <header className="bg-white border-b p-4 flex justify-between items-center sticky top-0 z-20 shadow-sm">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <ShieldCheck className="text-orange-500" /> Wissenswert Onboarding
        </h1>
      </header>

      <main className="max-w-xl mx-auto p-6">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 className="animate-spin text-orange-500" size={40} />
            <p className="text-stone-500">Lade Dokumente von obwissenswert.de...</p>
          </div>
        ) : error ? (
          <div className="bg-red-50 p-6 rounded-2xl text-red-700 flex items-center gap-3">
            <AlertCircle />
            <p>Verbindung zur Website fehlgeschlagen. Prüfe die Kategorie-ID.</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-stone-900 p-8 rounded-[2rem] text-white shadow-xl relative overflow-hidden">
               <div className="relative z-10">
                  <h2 className="text-2xl font-bold mb-2">Willkommen!</h2>
                  <p className="text-stone-400">Hier findest du alle aktuellen Unterlagen für deinen Start.</p>
               </div>
               <div className="absolute -right-10 -top-10 w-40 h-40 bg-orange-500 rounded-full opacity-20 blur-3xl"></div>
            </div>

            <div className="grid gap-4">
              {posts.map((post) => {
                const isDone = acceptedIds.includes(post.id);
                return (
                  <div key={post.id} className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm hover:border-orange-300 transition-all group">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${isDone ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                          {isDone ? <CheckCircle2 size={20} /> : <BookOpen size={20} />}
                        </div>
                        <div>
                          <h3 className={`font-bold leading-tight ${isDone ? 'line-through text-stone-400' : ''}`} dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
                          <p className="text-[10px] uppercase tracking-widest text-stone-400 mt-1">Dokument verfügbar</p>
                        </div>
                      </div>
                      <a 
                        href={post.link} 
                        target="_blank" 
                        rel="noreferrer"
                        className="p-2 text-stone-400 hover:text-orange-500 transition-colors"
                      >
                        <ExternalLink size={20} />
                      </a>
                    </div>
                    
                    <button
                      onClick={() => toggleAccept(post.id)}
                      className={`w-full py-3 rounded-xl font-bold transition-all ${
                        isDone 
                        ? 'bg-stone-100 text-stone-500' 
                        : 'bg-stone-900 text-white hover:bg-orange-600 shadow-lg active:scale-95'
                      }`}
                    >
                      {isDone ? 'Erledigt' : 'Gelesen & Akzeptieren'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}