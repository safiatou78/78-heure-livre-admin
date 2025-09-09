import { useState } from 'react';
import { m } from 'framer-motion';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';

import { varAlpha } from 'src/theme/styles';
import { Iconify } from 'src/components/iconify';
import { varFade, MotionViewport } from 'src/components/animate';

import { SectionTitle } from './components/section-title';
import { FloatLine, FloatPlusIcon, FloatTriangleDownIcon } from './components/svg-elements';

export function HomeFAQs({ sx, ...other }) {
  // Définir les questions et réponses
  const FAQs = [
    { question: 'Qu’elle sont vos service ?', answer: 'Notre sitre offre plusieurs sevices: achat des livres,sponsoriser un evennement,assister un Auteur etc. ...' },
    { question: 'Comment m’inscrire ?', answer: 'pour creer votre Compte aller en haut et cliquer sur pages,ensuite aller sur authentification et clic sur creation du compte.' },
    { question: 'Quel est le prix du livre ?', answer: 'Les tarifs varient en fonction du livre choisi.' },
  ];

  const [expanded, setExpanded] = useState(false); // Initialisation correcte de l'état expanded

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false); // Mise à jour de l'état avec le panel ouvert
  };

  const renderAccordion = (
  <Box>
    {FAQs.map((faq, index) => (
      <Accordion
        key={index}
        expanded={expanded === `panel${index}`} // Vérification si le panneau est ouvert
        onChange={handleChange(`panel${index}`)} // Définir le panneau à ouvrir
      >
        <AccordionSummary>
          <Typography variant="h6">{faq.question || "Question non définie"}</Typography> {/* Fallback si la question est undefined */}
        </AccordionSummary>
        <AccordionDetails>
          <Typography>{faq.answer || "Réponse non définie"}</Typography> {/* Fallback si la réponse est undefined */}
        </AccordionDetails>
      </Accordion>
    ))}
  </Box>
);


  const renderContact = (
    <Stack
      alignItems="center"
      sx={{
        px: 3,
        py: 8,
        textAlign: 'center',
        background: (theme) =>
          `linear-gradient(270deg, ${varAlpha(
            theme.vars.palette.grey['500Channel'],
            0.08
          )}, ${varAlpha(theme.vars.palette.grey['500Channel'], 0)})`,
      }}
    >
      <m.div variants={varFade().in}>
        <Button
          color="inherit"
          variant="contained"
          href="mailto:safiatoubalde427@gmail.com"
          startIcon={<Iconify icon="fluent:mail-24-filled" />}
        >
          Nous contacter
        </Button>
      </m.div>
    </Stack>
  );

  return (
    <Box component="section" sx={{ ...sx }} {...other}>
      <MotionViewport sx={{ py: 10, position: 'relative' }}>
        <TopLines />

        <Container>
          

          {/* Affichage des questions et réponses sous forme d'accordéon */}
          {renderAccordion}
        </Container>

        <Stack sx={{ position: 'relative' }}>
          <BottomLines />
          {renderContact}
        </Stack>
      </MotionViewport>
    </Box>
  );
}

// ----------------------------------------------------------------------

function TopLines() {
  return (
    <>
      <Stack
        spacing={8}
        alignItems="center"
        sx={{
          top: 64,
          left: 80,
          position: 'absolute',
          transform: 'translateX(-15px)',
        }}
      >
        <FloatTriangleDownIcon sx={{ position: 'static', opacity: 0.12 }} />
        <FloatTriangleDownIcon
          sx={{
            position: 'static',
            opacity: 0.24,
            width: 30,
            height: 15,
          }}
        />
      </Stack>
      <FloatLine vertical sx={{ top: 0, left: 80 }} />
    </>
  );
}

function BottomLines() {
  return (
    <>
      <FloatLine sx={{ top: 0, left: 0 }} />
      <FloatLine sx={{ bottom: 0, left: 0 }} />
      <FloatPlusIcon sx={{ top: -8, left: 72 }} />
      <FloatPlusIcon sx={{ bottom: -8, left: 72 }} />
    </>
  );
}
