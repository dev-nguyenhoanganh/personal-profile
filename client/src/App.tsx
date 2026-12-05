import { lazy, Suspense } from 'react';
import { MotionConfig } from 'motion/react';
import ShaderBackground from '@/components/ShaderBackground';
import { GlassFilterDefs } from '@/components/Glass';
import Nav from '@/components/Nav';
import Home from '@/pages/Home';
import Footer from '@/sections/Footer';
import useSmoothScroll from '@/hooks/useSmoothScroll';
import { LangProvider } from '@/i18n';
import { RouterProvider, useRouter } from '@/router';

const WritingIndex = lazy(() => import('@/pages/WritingIndex'));
const Article = lazy(() => import('@/pages/Article'));

function Page() {
  const { path } = useRouter();
  if (path === '/writing') return <WritingIndex />;
  const m = path.match(/^\/writing\/(.+)$/);
  if (m) return <Article slug={decodeURIComponent(m[1])} />;
  return <Home />;
}

export default function App() {
  useSmoothScroll();
  return (
    <LangProvider>
      <RouterProvider>
        <MotionConfig reducedMotion="user">
          <ShaderBackground />
          <GlassFilterDefs />
          <a className="skip" href="#main">
            Skip to content
          </a>
          <Nav />
          <Suspense fallback={<main className="section" />}>
            <Page />
          </Suspense>
          <Footer />
        </MotionConfig>
      </RouterProvider>
    </LangProvider>
  );
}
