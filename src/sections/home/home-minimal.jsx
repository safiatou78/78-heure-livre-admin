

import Box from '@mui/material/Box';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { CONFIG } from 'src/config-global';



import {  MotionViewport } from 'src/components/animate';
import { Iconify } from 'src/components/iconify/iconify';

import { FloatLine, FloatPlusIcon } from './components/svg-elements';
import useEmblaCarousel from 'embla-carousel-react';
import { Icon } from '@iconify/react';

import commentIcon from '@iconify/icons-mdi/comment';
import bellIcon from '@iconify/icons-mdi/bell';
import IconButton from '@mui/material/IconButton';

import heartOutlineIcon from '@iconify/icons-mdi/heart-outline'; // Cœur vid
import cartIcon from '@iconify/icons-mdi/cart';



export function HomeMinimal({ sx, ...other }) {
  const renderLines = (
    <>
      <FloatPlusIcon sx={{ top: 72, left: 72 }} />
      <FloatPlusIcon sx={{ bottom: 72, left: 72 }} />
      <FloatLine sx={{ top: 80, left: 0 }} />
      <FloatLine sx={{ bottom: 80, left: 0 }} />
      <FloatLine vertical sx={{ top: 0, left: 80 }} />
    </>
  );
  const [emblaRef] = useEmblaCarousel(); 


  const handleRedirectToAuth = () => {
    
    window.location.href = '/authentification';
  };
  return (
    <Box
      component="section"
      sx={{
        overflow: 'hidden',
        position: 'relative',
        py: { xs: 10, md: 20 },
        ...sx,
      }}
      {...other}
    >
      <MotionViewport>
        {renderLines}

        <Container sx={{ position: 'relative' }}>
          {/* Section  */}
          <Grid container spacing={4} alignItems="center">
            <Grid xs={12} md={6}>
              <Typography variant="h4" gutterBottom>
                Qui sommes-nous ?
              </Typography>
              <Typography>
                Nous sommes une plateforme dédiée à la promotion du livre et de la lecture, offrant un espace interactif pour les auteurs, les lecteurs et les partenaires du secteur littéraire.
              </Typography>
            </Grid>
            <Grid xs={12} md={6}>
              <Box component="img" src={`${CONFIG.assetsDir}/assets/images/about-us.webp`} alt="Qui sommes-nous" width="100%" borderRadius={2} />
            </Grid>
          </Grid>
          
          {/* Section Actualités récentes */}
          <Typography variant="h4" gutterBottom>
            Evennement en cours
          </Typography>
          <Box sx={{ display: 'flex', overflowX: 'auto', gap: 2, py: 4 }}>
            {[1, 2, 3, 4].map((index) => (
              <Box
                key={index}
                sx={{
                  width: 300,
                  p: 2,
                  bgcolor: 'background.paper',
                  borderRadius: 2,
                  boxShadow: 3,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <Box
                  component="img"
                  src={`${CONFIG.assetsDir}/assets/images/about/news-${index}.webp`}
                  alt={`Actualité ${index}`}
                  width="100%"
                  height="200px" // La hauteur fixée pour uniformiser les images
                  sx={{ objectFit: 'cover', borderRadius: 2 }}
                />
                <Typography variant="h6" mt={2}>
                  Titre de l'evennement {index}
                </Typography>
                <Typography variant="body2">Description courte de l’actualité...</Typography>

                {/* Icônes d'action */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
                  <IconButton onClick={handleRedirectToAuth} color="primary">
                    <Icon icon={heartOutlineIcon} width={24} height={24} />
                  </IconButton>
                  <IconButton onClick={handleRedirectToAuth} color="primary">
                    <Icon icon={commentIcon} width={24} />
                  </IconButton>
                  <IconButton onClick={handleRedirectToAuth} color="primary">
                    <Icon icon={bellIcon} width={24} />
                  </IconButton>
                </Box>
              </Box>
            ))}
          </Box>
          <Box sx={{ p: 2, textAlign: 'right' }}>
            <Button
              size="small"
              color="inherit"
              endIcon={<Iconify icon="eva:arrow-ios-forward-fill" width={18} sx={{ ml: -0.5 }} />}
            >
              Voir plus...
            </Button>
          </Box>
          {/* Section Livres récemment publiés */}
          <Typography variant="h4" gutterBottom> Livres Récemment Publiés </Typography>
          <Grid container spacing={10}>
            {[1, 2, 3, 4].map((index) => (
              <Grid xs={12} sm={6} md={3} key={index}>
                <Box sx={{ p: 2, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 3, mt: 2 }}>
                  <Box component="img" src={`${CONFIG.assetsDir}/assets/images/about/book-${index}.webp`} alt={`Livre ${index}`} width="100%" borderRadius={2} />
                  <Typography variant="h6" mt={2}>Titre du Livre {index}</Typography>
                  <Typography variant="body2">Description du livre...</Typography>
                  <Typography variant="subtitle1" fontWeight="bold" mt={1}>Prix : 20000 Gnf</Typography>
                  <Box sx={{ display: 'flex', justifyContent: 'flex-start', gap: 1, mt: 2 }}>
                    <IconButton onClick="" color="primary">
                      <Icon icon={heartOutlineIcon} width={24} height={24} />
                    </IconButton>
                    <IconButton onClick="" color="primary">
                      <Icon icon={cartIcon} width={24} height={24} />
                    </IconButton>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
          <Box sx={{ p: 2, textAlign: 'right' }}>
            <Button
              size="small"
              color="inherit"
              endIcon={<Iconify icon="eva:arrow-ios-forward-fill" width={18} sx={{ ml: -0.5 }} />}
            >
              Voir plus...
            </Button>
          </Box>
          
          {/* Section Partenaires */}
          <Typography variant="h4" gutterBottom> Nos Meilleurs Partenaires </Typography>
      
          <Box sx={{ display: 'flex', overflowX: 'auto', gap: 2, py: 4 }}>
            {[1, 2, 3, 4].map((index) => (
              <Box
                key={index}
                sx={{
                  width: 300,
                  p: 2,
                  bgcolor: 'background.paper',
                  borderRadius: 2,
                  boxShadow: 3,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <Box
                  component="img"
                  src={`${CONFIG.assetsDir}/assets/images/about/partner-${index}.webp`}
                  alt={`Actualité ${index}`}
                  width="100%"
                  height="200px" // La hauteur fixée pour uniformiser les images
                  sx={{ objectFit: 'cover', borderRadius: 2 }}
                />
                <Typography variant="h6" mt={2}>
                  nom de l'entreprise {index}
                </Typography>
                <Typography variant="body2">Description courte sur l'entreprise...</Typography>

                {/* Icônes d'action */}
                <Box sx={{ display: 'flex', justifyContent: 'left'}}>
                  <IconButton onClick={handleRedirectToAuth} color="primary">
                    <Icon icon={heartOutlineIcon} width={24} height={24} />
                  </IconButton>
                
                </Box>
              </Box>
            ))}
           
          </Box>
          <Box sx={{ p: 2, textAlign: 'right' }}>
            <Button
              size="small"
              color="inherit"
              endIcon={<Iconify icon="eva:arrow-ios-forward-fill" width={18} sx={{ ml: -0.5 }} />}
            >
              Voir plus...
            </Button>
          </Box>

          
          {/* Section Auteurs */}
          <Typography variant="h4" gutterBottom> Nos auteurs les plus populaire</Typography>
         
          <Box sx={{ display: 'flex', overflowX: 'auto', gap: 2, py: 4 }}>
            {[1, 2, 3, 4].map((index) => (
              <Box
                key={index}
                sx={{
                  width: 300,
                  p: 2,
                  bgcolor: 'background.paper',
                  borderRadius: 2,
                  boxShadow: 3,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <Box
                  component="img"
                  src={`${CONFIG.assetsDir}/assets/images/about/author-${index}.webp`}
                  alt={`Actualité ${index}`}
                  width="100%"
                  height="200px" // La hauteur fixée pour uniformiser les images
                  sx={{ objectFit: 'cover', borderRadius: 2 }}
                />
                <Typography variant="h6" mt={2}>
                  nom et prenom de l'auteur {index}
                </Typography>
                <Typography variant="body2">Description courte de l'auteur...</Typography>

                {/* Icônes d'action */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
                  <IconButton onClick={handleRedirectToAuth} color="primary">
                    <Icon icon={heartOutlineIcon} width={24} height={24} />
                  </IconButton>
                  <IconButton onClick={handleRedirectToAuth} color="primary">
                    <Icon icon={commentIcon} width={24} />
                  </IconButton>
                  <IconButton onClick={handleRedirectToAuth} color="primary">
                    <Icon icon={bellIcon} width={24} />
                  </IconButton>
                </Box>
              </Box>

            ))}
          </Box>
          <Box sx={{ p: 2, textAlign: 'right' }}>
            <Button
              size="small"
              color="inherit"
              endIcon={<Iconify icon="eva:arrow-ios-forward-fill" width={18} sx={{ ml: -0.5 }} />}
            >
              Voir plus...
            </Button>
          </Box>
        </Container>
      </MotionViewport>
    </Box>
  );
}
