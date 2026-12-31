import { Layout as DoomLayout } from '@alauda/doom/theme';

import { TrademarkFooter } from './TrademarkFooter';

export * from '@alauda/doom/theme';

// Shadow the re-exported Layout so every rendered documentation page carries
// the verbatim Redis Ltd. and LF Projects, LLC trademark notices in its footer.
export const Layout = () => (
  <>
    <DoomLayout />
    <TrademarkFooter />
  </>
);
