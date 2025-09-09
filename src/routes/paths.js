// import { paramCase } from 'src/utils/change-case';

import { _id, _postTitles } from 'src/_mock/assets';
// ----------------------------------------------------------------------
const MOCK_ID = _id[1];

const MOCK_TITLE = _postTitles[2];
//------------------------------------------------------------------------
const ROOTS = {
  AUTH: '/auth',
  DASHBOARD: '/dashboard',
};

//-------------------------------------------------------

// ----------------------------------------------------------------------

export const paths = {
  faqs: '/faqs',
  minimalStore: 'https://mui.com/store/items/minimal-dashboard/',
  // AUTH
  auth: {
    amplify: {
      signIn: `${ROOTS.AUTH}/amplify/sign-in`,
      verify: `${ROOTS.AUTH}/amplify/verify`,
      signUp: `${ROOTS.AUTH}/amplify/sign-up`,
      updatePassword: `${ROOTS.AUTH}/amplify/update-password`,
      resetPassword: `${ROOTS.AUTH}/amplify/reset-password`,
    },
    jwt: {
      signIn: `${ROOTS.AUTH}/jwt/sign-in`,
      signUp: `${ROOTS.AUTH}/jwt/sign-up`,
    },
    firebase: {
      signIn: `${ROOTS.AUTH}/firebase/sign-in`,
      verify: `${ROOTS.AUTH}/firebase/verify`,
      signUp: `${ROOTS.AUTH}/firebase/sign-up`,
      resetPassword: `${ROOTS.AUTH}/firebase/reset-password`,
    },
    auth0: {
      signIn: `${ROOTS.AUTH}/auth0/sign-in`,
    },
    supabase: {
      signIn: `${ROOTS.AUTH}/supabase/sign-in`,
      verify: `${ROOTS.AUTH}/supabase/verify`,
      signUp: `${ROOTS.AUTH}/supabase/sign-up`,
      updatePassword: `${ROOTS.AUTH}/supabase/update-password`,
      resetPassword: `${ROOTS.AUTH}/supabase/reset-password`,
    },
  },
  // DASHBOARD
  dashboard: {
    root: ROOTS.DASHBOARD,
    // two: `${ROOTS.DASHBOARD}/two`,
    // three: `${ROOTS.DASHBOARD}/three`,
    livre: {
      root: `${ROOTS.DASHBOARD}/livre`,
      new: `${ROOTS.DASHBOARD}/livre/new`,
      details: (id) => `${ROOTS.DASHBOARD}/livre/${id}`,
      edit: (id) => `${ROOTS.DASHBOARD}/livre/${id}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/livre/${MOCK_ID}`,
        edit: `${ROOTS.DASHBOARD}/livre/${MOCK_ID}/edit`,
      },
    },
    auteurs: {
      root: `${ROOTS.DASHBOARD}/auteurs`,
      new: `${ROOTS.DASHBOARD}/auteurs/new`,
      list: `${ROOTS.DASHBOARD}/auteurs/list`,
      details: (id) => `${ROOTS.DASHBOARD}/auteurs/${id}`,
      edit: (id) => `${ROOTS.DASHBOARD}/auteurs/${id}/edit`,
      demo: {
        edit: `${ROOTS.DASHBOARD}/auteurs/${MOCK_ID}/edit`,
        details: `${ROOTS.DASHBOARD}/auteurs/${MOCK_ID}`,
      },
    },
    partenaires: {
      root: `${ROOTS.DASHBOARD}/partenaires`,
      new: `${ROOTS.DASHBOARD}/partenaires/new`,
      list: `${ROOTS.DASHBOARD}/partenaires/list`,
      details: (id) => `${ROOTS.DASHBOARD}/partenaires/${id}`,
      edit: (id) => `${ROOTS.DASHBOARD}/partenaires/${id}/edit`,
      demo: {
        edit: `${ROOTS.DASHBOARD}/partenaires/${MOCK_ID}/edit`,
        details: `${ROOTS.DASHBOARD}/partenaires/${MOCK_ID}`,
      },
    },
    user: {
      root: `${ROOTS.DASHBOARD}/user`,
      new: `${ROOTS.DASHBOARD}/user/new`,
      list: `${ROOTS.DASHBOARD}/user/list`,
      cards: `${ROOTS.DASHBOARD}/user/cards`,
      profile: `${ROOTS.DASHBOARD}/user/profile`,
      account: `${ROOTS.DASHBOARD}/user/account`,
      edit: (id) => `${ROOTS.DASHBOARD}/user/${id}/edit`,
      demo: {
        edit: `${ROOTS.DASHBOARD}/user/${MOCK_ID}/edit`,
      },
    },
    evennements: {
      root: `${ROOTS.DASHBOARD}/evennements`,
      new: `${ROOTS.DASHBOARD}/evennements/new`,
      list: `${ROOTS.DASHBOARD}/evennements/list`,
      details: (id) => `${ROOTS.DASHBOARD}/evennements/${id}`,
      edit: (id) => `${ROOTS.DASHBOARD}/evennements/${id}/edit`,
      demo: {
        edit: `${ROOTS.DASHBOARD}/evennements/${MOCK_ID}/edit`,
        details: `${ROOTS.DASHBOARD}/evennements/${MOCK_ID}`,
      },
    },
    reunions: {
      root: `${ROOTS.DASHBOARD}/reunions`,
      new: `${ROOTS.DASHBOARD}/reunions/new`,
      list: `${ROOTS.DASHBOARD}/reunions/list`,
      details: (id) => `${ROOTS.DASHBOARD}/reunions/${id}`,
      edit: (id) => `${ROOTS.DASHBOARD}/reunions/${id}/edit`,
      demo: {
        edit: `${ROOTS.DASHBOARD}/reunions/${MOCK_ID}/edit`,
        details: `${ROOTS.DASHBOARD}/reunions/${MOCK_ID}`,
      },
    },
    actualites: {
      root: `${ROOTS.DASHBOARD}/actualites`,
      new: `${ROOTS.DASHBOARD}/actualites/new`,
      list: `${ROOTS.DASHBOARD}/actualites/list`,
      details: (id) => `${ROOTS.DASHBOARD}/actualites/${id}`,
      edit: (id) => `${ROOTS.DASHBOARD}/actualites/${id}/edit`,
      demo: {
        edit: `${ROOTS.DASHBOARD}/actualites/${MOCK_ID}/edit`,
        details: `${ROOTS.DASHBOARD}/actualites/${MOCK_ID}`,
      },
    },
    statistiqueSite: {
      root: `${ROOTS.DASHBOARD}/statistiqueSite`,
      list: `${ROOTS.DASHBOARD}/statistiqueSite/list`,
      details: (id) => `${ROOTS.DASHBOARD}/statistiqueSite/${id}`,
      edit: (id) => `${ROOTS.DASHBOARD}/statistiqueSite/${id}/edit`,
      demo: {
        edit: `${ROOTS.DASHBOARD}/statistiqueSite/${MOCK_ID}/edit`,
        details: `${ROOTS.DASHBOARD}/statistiqueSite/${MOCK_ID}`,
      },
    },
  },
  
};
