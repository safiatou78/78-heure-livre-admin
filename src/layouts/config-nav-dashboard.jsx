import { paths } from 'src/routes/paths';

import { CONFIG } from 'src/config-global';

import { SvgColor } from 'src/components/svg-color';

// ----------------------------------------------------------------------

const icon = (name) => <SvgColor src={`${CONFIG.assetsDir}/assets/icons/navbar/${name}.svg`} />;

const ICONS = {
  job: icon('ic-job'),
  blog: icon('ic-blog'),
  chat: icon('ic-chat'),
  mail: icon('ic-mail'),
  user: icon('ic-user'),
  file: icon('ic-file'),
  lock: icon('ic-lock'),
  tour: icon('ic-tour'),
  order: icon('ic-order'),
  label: icon('ic-label'),
  blank: icon('ic-blank'),
  kanban: icon('ic-kanban'),
  folder: icon('ic-folder'),
  course: icon('ic-course'),
  banking: icon('ic-banking'),
  booking: icon('ic-booking'),
  invoice: icon('ic-invoice'),
  product: icon('ic-product'),
  calendar: icon('ic-calendar'),
  disabled: icon('ic-disabled'),
  external: icon('ic-external'),
  menuItem: icon('ic-menu-item'),
  ecommerce: icon('ic-ecommerce'),
  analytics: icon('ic-analytics'),
  dashboard: icon('ic-dashboard'),
  parameter: icon('ic-parameter'),
  news: icon('ic-news'),
};

// ----------------------------------------------------------------------

export const navData = [
  /**
   * Overview
   */
  {
    subheader: 'Tableau de bord',
    items: [
      { title: "Vue d'ensemble", path: paths.dashboard.root, icon: ICONS.dashboard },
    
    ],
  },
  /**
   * Management
   */
  {
    subheader: 'Gestion',
    items: [
      {
        title: 'Auteur',
        path: paths.dashboard.auteurs.root,
        icon: ICONS.user,
        children: [
          { title: 'Listes', path: paths.dashboard.auteurs.root },
          
        ],
      },
      // {
      //   title: 'Livre',
      //   path: paths.dashboard.livre.root,
      //   icon: ICONS.folder,
      //   children: [
      //     { title: 'Listes', path: paths.dashboard.livre.root },
        
      //   ],
      // },
      {
        title: 'Partenaires',
        path: paths.dashboard.partenaires.root,
        icon: ICONS.user,
        children: [
          { title: 'Listes', path: paths.dashboard.partenaires.root },
        
        ],
      },
     
      
      
      {
        title: 'Evennements',
        path: paths.dashboard.evennements.root,
        icon: ICONS.external,
        children: [
          { title: 'Listes', path: paths.dashboard.evennements.root },
     
        ],
      },
      {
        title: 'Reunions',
        path: paths.dashboard.reunions.root,
        icon: ICONS.blog,
        children: [
          { title: 'Listes', path: paths.dashboard.reunions.root },
        
        ],
      },
      {
        title: 'Actialités',
        path: paths.dashboard.actualites.root,
        icon: ICONS.external,
        children: [
          { title: 'Listes', path: paths.dashboard.actualites.root },
      
        ],
      },
      {
        title: 'Utilisateurs',
        path: paths.dashboard.livre.root,
        icon: ICONS.user,
        children: [
          { title: 'Listes', path: paths.dashboard.user.list },
     
        ],
      },
      
    ],
  },
  
  
 
  
  {
    subheader: 'Statistique du site',
    items: [
      {
        title: 'Statistiques',
        path: paths.dashboard.statistiqueSite.root,
        icon: ICONS.analytics,
        
      },
      
    ],
  },
  {
    subheader: 'Historique de navigation',
    items: [
      {
        title: 'Group',
        path: paths.dashboard.livre.root,
        icon: ICONS.user,
        
      },
    ],
  },
  

  
  
];
