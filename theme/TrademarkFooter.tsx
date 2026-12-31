import { usePageData } from '@rspress/core/runtime';

import './trademark-footer.css';

/**
 * Verbatim Redis Ltd. and LF Projects, LLC trademark notices, rendered as a
 * site-wide footer on every documentation page.
 *
 * The ACP component compliance guide requires trademark attribution on the
 * same page where third-party marks appear, and accepts a footer rendered on
 * every page. Reproduce all four paragraphs verbatim -- do not reword,
 * abbreviate, translate, or drop the registered-trademark signs.
 *
 * Keep these four paragraphs identical to `docs/en/intro.mdx` and
 * `docs/en/limitations.mdx`.
 */
export const TrademarkFooter = () => {
  const { page } = usePageData();
  const inset = page.pageType === 'doc' ? ' doom-trademark-footer--inset' : '';
  return (
    <footer className={`doom-trademark-footer${inset}`}>
      <p>
        Redis® is a registered trademark of Redis Ltd. Any rights therein are reserved to Redis
        Ltd. Any use by Alauda is for referential purposes only and does not indicate any
        sponsorship, endorsement or affiliation between Redis Ltd. and Alauda.
      </p>
      <p>
        Alauda is an independent vendor. This product is not affiliated with, endorsed by, or
        sponsored by Redis Ltd. All trademarks are the property of their respective owners and are
        used here for identification purposes only.
      </p>
      <p>Valkey® is a registered trademark of LF Projects, LLC.</p>
      <p>
        Alauda is an independent vendor. This product is not affiliated with, endorsed by, or
        sponsored by LF Projects, LLC. All trademarks are the property of their respective owners
        and are used here for identification purposes only.
      </p>
    </footer>
  );
};
