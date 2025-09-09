'use client';
import { Iconify } from 'src/components/iconify/iconify';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';
import { Box } from '@mui/material';
import { CONFIG } from 'src/config-global';
import { DashboardContent } from 'src/layouts/dashboard';
import {
  _analyticTasks,
  _analyticPosts,
  _analyticTraffic,
  _analyticOrderTimeline,
} from 'src/_mock';

import { ActivitesRecent } from '../actialites';

import { StatistiquePaysUtilisateur } from '../statistique-pays-utilisateur';
import { StatistiquesCategorie } from '../statistique-categorie';
import {StatistiqueAuteursLesPlusSuivis} from '../statistiques-auteur-suivi';
import { StatistiqueWidget } from '../statistique-widget';
import {StatistiqueActivites} from '../statistique-activite';
import {CategorieLivre} from '../categorie-livre';
import { AnalyticsConversionRates } from '../dashboad';

// ----------------------------------------------------------------------

export function DashboardView() {
  const currentYear = new Date().getFullYear();
 
  const topAuteurs = [
    { nom: 'Safiatou balde', abonnes: 32000 },
    { nom: 'Boubacar bah', abonnes: 29000 },
    { nom: 'Siba Teoro', abonnes: 27000 },
    { nom: 'Vani', abonnes: 25000 },
    { nom: 'Maimouna diallo', abonnes: 22000 },
  ];

  return (
    <DashboardContent maxWidth="xl">
      <Typography variant="h5" sx={{ mb: { xs: 3, md: 5 } }}>
        Bonjour, Soyez le Bienvenue 👋
      </Typography>
   

      <Grid container spacing={3}>
        <Grid xs={12} sm={6} md={3}>
          <StatistiqueWidget
            title="Totale des livres Publiés"
            percent={2.6}
            total={714000}
            icon={
              <img alt="icon" src={`${CONFIG.assetsDir}/assets/icons/glass/ic-glass-buy.svg`} />
            }
            chart={{
              categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
              series: [22, 8, 35, 50, 82, 84, 77, 12],
            }}
          />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <StatistiqueWidget
            title="Totale des Utilisateurs"
            percent={-0.1}
            total={1352831}
            color="secondary"
            icon={
              <img alt="icon" src={`${CONFIG.assetsDir}/assets/icons/glass/ic-glass-users.svg`} />
            }
            chart={{
              categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
              series: [56, 47, 40, 62, 73, 30, 23, 54],
            }}
          />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <StatistiqueWidget
            title="Totale des Partenaires"
            percent={2.8}
            total={1723315}
            color="warning"
            icon={
              <img alt="icon" src={`${CONFIG.assetsDir}/assets/icons/glass/ic-glass-users.svg`} />
            }
            chart={{
              categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
              series: [40, 70, 50, 28, 70, 75, 7, 64],
            }}
          />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <StatistiqueWidget
            title="Totale des  Auteurs"
            percent={3.6}
            total={234}
            color="error"
            icon={
              <img alt="icon" src={`${CONFIG.assetsDir}/assets/icons/glass/ic-glass-users.svg`} />
            }
            chart={{
              categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
              series: [56, 30, 23, 54, 47, 40, 62, 73],
            }}
          />
        </Grid>
        <Grid xs={12} md={6} lg={12}>
          <ActivitesRecent title="Actualité En Cours" list={_analyticPosts} />
        </Grid>

        <Grid xs={12} md={12} lg={12}>
            <StatistiqueActivites
                title="Activites planifiées"
                // subheader="Statistics on balance over time"
                chart={{
                  series: [
                    {
                      name: 'Semaine',
                      categories: ['Semaine 1', 'Semaine 2', 'Semaine 3', 'Semaine 4', 'Semaine 5'],
                      data: [
                        { name: 'Evennements', data: [24, 41, 35, 151, 49] },
                        { name: 'Reunions', data: [24, 56, 77, 88, 99] },
                      
                      ],
                    },
                    {
                      name: 'Mois',
                      categories: ['Janv', 'Fevr', 'Mars', 'Avri', 'Mai', 'Juin', 'Juil', 'Août', 'Sept'],
                      data: [
                        { name: 'Evennements', data: [83, 112, 119, 88, 103, 112, 114, 108, 93] },
                        { name: 'Reunions', data: [46, 46, 43, 58, 40, 59, 54, 42, 51] },
                        
                      ],
                    },
                    {
                      name: 'Annee',
                      categories: ['2018', '2019', '2020', '2021', '2022', '2023'],
                      data: [
                        { name: 'Evennements', data: [76, 42, 29, 41, 27, 96] },
                        { name: 'Reunions', data: [46, 44, 24, 43, 44, 43] },
                        
                      ],
                    },
                  ],
                }}
              />
        </Grid>
        <Grid xs={12} md={12} lg={12}>
            {/* Title for "Statistiques des livres" */}
            <Box sx={{ 
              backgroundColor: '#C8E6C9', 
              padding: '10px', 
              borderRadius: '8px', 
              mb: { xs: 3, md: 5 },
              color: '#2c6b4f', // Text color
            }}>
              <Typography variant="h8">
                Statistiques des livres 📘 
              </Typography>
            </Box>
          </Grid>
        
        <Grid xs={12} md={4} lg={6}>
          <StatistiquePaysUtilisateur
            title="5 top des livres  les plus consultés"
            chart={{
              series: [
                { label: 'Livre 1', value: 3500 },
                { label: 'Livre 2', value: 2500 },
                { label: 'Livre 3', value: 1500 },
                { label: 'Livre 4', value: 500 },
              ],
            }}
          />
        </Grid>

        <Grid xs={12} md={6} lg={6}>
          <AnalyticsConversionRates
            title="Nombres d'achat"
            chart={{
              categories: ['Livre 1', 'Livre 2', 'Livre 3', 'Livre 4', 'Livre 5'],
              series: [
                { name: '2024', data: [44, 55, 41, 64, 22] },
                { name: '2025', data: [53, 32, 33, 52, 13] },
              ],
            }}
          />
        </Grid>

       <Grid xs={12} md={6} lg={12}>
       <CategorieLivre
              title="Categories des livres"
              chart={{
                series: [
                  { label: 'categorie A', value: 22 },
                  { label: 'categorie B', value: 18 },
                  { label: 'categorie C', value: 16 },
                  { label: 'categorie D', value: 17 },
                  { label: 'categorie E', value: 14 },
                  { label: 'categorie F', value: 22 },
                  { label: 'categorie G', value: 10 },
                  { label: 'categorie H', value: 21 },
                ],
                icons: [
                  <Iconify icon="streamline:dices-entertainment-gaming-dices-solid" />,
                  <Iconify icon="maki:fuel" />,
                  <Iconify icon="ion:fast-food" />,
                  <Iconify icon="maki:cafe" />,
                  <Iconify icon="basil:mobile-phone-outline" />,
                  <Iconify icon="solar:medical-kit-bold" />,
                  <Iconify icon="ic:round-fitness-center" />,
                  <Iconify icon="solar:cart-3-bold" />,
                ],
              }}
            />
       </Grid>
       <Grid xs={12} md={12} lg={12}>
            {/* Title for "Statistiques des livres" */}
            <Box sx={{ 
              backgroundColor: '#C8E6C9', 
              padding: '10px', 
              borderRadius: '8px', 
              mb: { xs: 3, md: 5 },
              color: '#2c6b4f', // Text color
            }}>
              <Typography variant="h8">
                Statistiques pour les auteurs 👥
              </Typography>
            </Box>
          </Grid>
          <Grid xs={12} md={12} lg={12}>
          <StatistiquesCategorie
            title="Nombre moyen de publications par auteur "
           
            chart={{
              categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
              series: [
                { name: 'Auteurs 1', data: [43, 33, 22, 37, 67, 68, 37, 24, 55] },
                { name: 'Auteurs 2', data: [51, 70, 47, 67, 40, 37, 24, 70, 24] },
                { name: 'Auteurs 3', data: [30, 21, 47, 70, 40, 30, 10, 70, 47] },
              ],
            }}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={12}>
          <StatistiqueAuteursLesPlusSuivis data={topAuteurs} />
        </Grid>
        <Grid xs={12} md={12} lg={12}>
            {/* Title for "Statistiques des livres" */}
            <Box sx={{ 
              backgroundColor: '#C8E6C9', 
              padding: '10px', 
              borderRadius: '8px', 
              mb: { xs: 3, md: 5 },
              color: '#2c6b4f', // Text color
            }}>
              <Typography variant="h8">
                Statistiques pour les Partenaires 👥
              </Typography>
            </Box>
          </Grid>
          <Grid xs={12} md={12} lg={12}>
          <StatistiquesCategorie
            title="Croissance des partenariats "
           
            chart={{
              categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
              series: [
                { name: 'partenariat', data: [43, 33, 22, 37, 67, 68, 37, 24, 55] },
             
              ],
            }}
          />
        </Grid>
      </Grid>
    </DashboardContent>
  );
}
