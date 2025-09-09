import { useTheme } from '@mui/material/styles';
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import { Chart, useChart } from 'src/components/chart';

export function StatistiqueAuteursLesPlusSuivis({ data }) {
  const theme = useTheme();

  const chartOptions = useChart({
    chart: { type: 'bar' },
    colors: [theme.palette.primary.dark,],
    xaxis: {
      categories: data.map((auteur) => auteur.nom), // Noms des auteurs
    },
    tooltip: {
      y: { formatter: (value) => `${value} abonnés` },
    },
  });

  return (
    <Card sx={{ p: 3, boxShadow: 'none', position: 'relative' }}>
      <Box sx={{ mb: 2, typography: 'h6' }}>Classement des Auteurs les plus suivis</Box>
      <Chart type="bar" series={[{ data: data.map((auteur) => auteur.abonnes) }]} options={chartOptions} height={350} />
    </Card>
  );
}
