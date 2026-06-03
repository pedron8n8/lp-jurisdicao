import { SiteHeader } from '@/components/site-header';
import { Hero } from '@/components/sections/hero';
import { Problem } from '@/components/sections/problem';
import { Solution } from '@/components/sections/solution';
import { Features } from '@/components/sections/features';
import { Differentials } from '@/components/sections/differentials';
import { Traction } from '@/components/sections/traction';
import { Market } from '@/components/sections/market';
import { SocialProof } from '@/components/sections/social-proof';
import { Team } from '@/components/sections/team';
import { Closing } from '@/components/sections/closing';
import { SiteFooter } from '@/components/site-footer';

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Features />
        <Differentials />
        <Traction />
        <Market />
        <SocialProof />
        <Team />
        <Closing />
      </main>
      <SiteFooter />
    </>
  );
}
