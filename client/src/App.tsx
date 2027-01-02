import { lazy, Suspense, useEffect } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import ShaderBackground from '@/components/ShaderBackground';
import SeasonFall from '@/components/SeasonFall';
import Sidebar from '@/components/Sidebar';
import { HeaderSlotProvider } from '@/components/HeaderPicker';
import Home from '@/pages/Home';
import Footer from '@/sections/Footer';
import useSmoothScroll from '@/hooks/useSmoothScroll';
import { useViewShift } from '@/hooks/useViewShift';
import { LangProvider, useLang } from '@/i18n';
import { RouterProvider, useRouter } from '@/router';
import { ThemeProvider } from '@/theme';
import { applySeo, pageSeo } from '@/seo';

const StoryPage = lazy(() => import('@/pages/StoryPage'));
const WorkPage = lazy(() => import('@/pages/WorkPage'));
const Gallery = lazy(() => import('@/pages/Gallery'));
const MountainsPage = lazy(() => import('@/pages/MountainsPage'));
const SilenceTimes = lazy(() => import('@/pages/SilenceTimes'));
const Article = lazy(() => import('@/pages/Article'));
const NotFound = lazy(() => import('@/pages/NotFound'));

function Page({ path }: { path: string }) {
  switch (path) {
    case '/':
      return <Home />;
    case '/story':
      return <StoryPage />;
    case '/work':
    case '/career':
      return <WorkPage />;
    case '/photography':
      return <Gallery />;
    case '/mountains':
      return <MountainsPage />;
    case '/writing':
      return <SilenceTimes />;
  }
  const m = path.match(/^\/writing\/(.+)$/);
  if (m) return <Article slug={decodeURIComponent(m[1])} />;
  return <NotFound />;
}

function Routes() {
  const { path } = useRouter();
  const { lang } = useLang();

  useEffect(() => {
    // articles set their own tags once their text has loaded
    if (!path.startsWith('/writing/')) applySeo(path, pageSeo(path, lang), lang);
  }, [path, lang]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={path}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
        <Suspense fallback={<main className="section page" />}>
          <Page path={path} />
        </Suspense>
        <Footer />
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  useSmoothScroll();
  useViewShift();
  return (
    <ThemeProvider>
    <LangProvider>
      <RouterProvider>
        <MotionConfig reducedMotion="user">
          <ShaderBackground />
          <SeasonFall on="page" />
          <a className="skip" href="#main">
            Skip to content
          </a>
          <HeaderSlotProvider>
            <Sidebar />
            <div className="shell">
              <Routes />
            </div>
          </HeaderSlotProvider>
        </MotionConfig>
      </RouterProvider>
    </LangProvider>
    </ThemeProvider>
  );
}
