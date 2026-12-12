// @ts-check
import { defineConfig } from 'astro/config';

// Static site. Old WordPress URLs are redirected to the new structure so existing links and
// search results keep working.
export default defineConfig({
  site: 'https://r2r.com.pl',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  devToolbar: { enabled: false },
  image: { responsiveStyles: false },
  redirects: {
    '/ofirmie': '/o-nas/',
    '/galeria': '/realizacje/',
    '/budownictwo-uslugowe-i-uzytecznosci-publicznej': '/realizacje/#uslugowe',
    '/budownictwo-mieszkaniowe': '/realizacje/#mieszkaniowe',
    '/obiekty-zabytkowe': '/realizacje/#zabytkowe',
    '/obiekty-sportowo-rekreacyjne': '/realizacje/#sportowe',
    '/inspektor-nadzoru': '/warto-wiedziec/inspektor-nadzoru/',
    '/inspektor-nadzoru-a-prawo-budowlane': '/warto-wiedziec/inspektor-nadzoru-a-prawo-budowlane/',
    '/inwestor-zastepczy': '/warto-wiedziec/inwestor-zastepczy/',
    '/nadzor-konserwatorski': '/warto-wiedziec/nadzor-konserwatorski/',
  },
});
