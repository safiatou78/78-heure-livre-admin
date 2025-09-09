import { CONFIG } from 'src/config-global';
import { ActualitesCreateView } from 'src/sections/actualites/view';


// ----------------------------------------------------------------------

export const metadata = { title: `planification d'une reunion | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <ActualitesCreateView />;
}
