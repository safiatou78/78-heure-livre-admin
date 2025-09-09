import { paths } from 'src/routes/paths';

import { CONFIG } from 'src/config-global';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export const navData = [
  { title: 'Accueil', path: '/', icon: <Iconify width={22} icon="solar:home-2-bold-duotone" /> },
  
  {
    title: 'Pages',
    path: '/pages',
    icon: <Iconify width={22} icon="solar:file-bold-duotone" />,
    children: [
      {
        subheader: 'Other',
        items: [
          // { title: 'About us', path: paths.about },
          // { title: 'Contact us', path: paths.contact },
        
        ],
      },
      {
        subheader: 'Authentification',
        items: [
          // { title: 'Se connecter', path: paths.auth.firebase.signIn },
          // { title: 'Creation du Compte', path: paths.auth.firebase.signUp },
        ]
      },
      {
        subheader: 'Spaces',
        items: [
        
          { title: 'Accueil',  path: '/' },
          { title: 'Administrateur', path:  CONFIG.auth.redirectPath },
          // { title: 'Auteur', path: paths.product.demo.details},
          // { title: 'Achat livre', path: paths.product.root },
          // { title: 'Partenaire', path: paths.post.demo.details },
          // { title: 'Actialites', path: paths.post.demo.details },
          // { title: 'Utilisateurs', path: paths.post.demo.details },
         
        
        ],
      },

      {
        subheader: 'Administration',
        items: [
          
         
          // { title: 'Mis à jour du mot de passe', path: paths.auth.firebase.updatePassword },
          // { title: 'verification du compte mail', path: paths.auth.firebase.verify },
        
        ],
      },
     
     
      { subheader: 'Dashboard', items: [{ title: 'Espace ', path: CONFIG.auth.redirectPath }] },
    ],
  },
 
];
