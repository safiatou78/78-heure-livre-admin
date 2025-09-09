import Box from '@mui/material/Box';
import Pagination, { paginationClasses } from '@mui/material/Pagination';

import { LivreItem } from './livre-item';
import { LivreItemSkeleton } from './livre-skeleton';

// ----------------------------------------------------------------------

export function LivreList({ products, loading, ...other }) {
  const renderLoading = <LivreItemSkeleton />;

  const renderList = livre.map((product) => <LivreItem key={livre.id} livre={livre} />);

  return (
    <>
      <Box
        gap={3}
        display="grid"
        gridTemplateColumns={{
          xs: 'repeat(1, 1fr)',
          sm: 'repeat(2, 1fr)',
          md: 'repeat(3, 1fr)',
          lg: 'repeat(4, 1fr)',
        }}
        {...other}
      >
        {loading ? renderLoading : renderList}
      </Box>

      {livres.length > 8 && (
        <Pagination
          count={8}
          sx={{
            mt: { xs: 5, md: 8 },
            [`& .${paginationClasses.ul}`]: { justifyContent: 'center' },
          }}
        />
      )}
    </>
  );
}
