import Box from '@mui/material/Box';
import Pagination, { paginationClasses } from '@mui/material/Pagination';

import { EvenementItem } from './evenement-items';
import { EvenementItemSkeleton } from './evenement_sketeton';

// ----------------------------------------------------------------------

export function EvenementList({ evenements, loading, ...other }) {
  const renderLoading = <EvenementItemSkeleton />;

  const renderList = evenements.map((evenement) => <EvenementItem key={evenement.id} evenement={evenement} />);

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

      {products.length > 8 && (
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
