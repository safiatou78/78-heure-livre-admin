import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';

// ----------------------------------------------------------------------

export function PartenaireDetails({ partenaire }) {
  if (!partenaire) {
    return <Typography>Chargement des informations du partenaire...</Typography>;
  }

  return (
    <Card sx={{ p: 5 }}>
      <Box
        display="grid"
        rowGap={5}
        gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' }}
      >
        {/* Section du Logo */}
        <Box
          component="img"
          alt="logo"
          src={partenaire?.logo || '/default-logo.png'}
          sx={{ width: 100, height: 100, objectFit: 'contain', borderRadius: 2 }}
        />

        {/* Section du Site Web */}
        <Stack spacing={1}>
          <Typography variant="subtitle1">Site Web</Typography>
          <Typography
            variant="body2"
            component="a"
            href={partenaire?.siteweb}
            target="_blank"
            rel="noopener noreferrer"
            sx={{ color: 'primary.main', textDecoration: 'underline' }}
          >
            {partenaire?.siteweb || 'Non disponible'}
          </Typography>
        </Stack>

        {/* Section de la Biographie */}
        <Stack spacing={1}>
          <Typography variant="subtitle1">Biographie</Typography>
          <Typography variant="body2">
            {partenaire?.biographie || 'Aucune biographie disponible.'}
          </Typography>
        </Stack>

        {/* Section de l'Adresse */}
        <Stack spacing={1}>
          <Typography variant="subtitle1">Adresse</Typography>
          <Typography variant="body2">{partenaire?.adresse || 'Non disponible'}</Typography>
        </Stack>

        {/* Section du Contact */}
        <Stack spacing={1}>
          <Typography variant="subtitle1">Contact</Typography>
          <Typography variant="body2">{partenaire?.contact || 'Non disponible'}</Typography>
        </Stack>
      </Box>

      <Divider sx={{ my: 5 }} />

      <Typography align="center" variant="body2" sx={{ color: 'text.secondary' }}>
        Merci de consulter les informations du partenaire.
      </Typography>
    </Card>
  );
}
