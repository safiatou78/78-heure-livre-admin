import Pagination, { paginationClasses } from '@mui/material/Pagination';

import { ActualiteReviewItem } from './actualite-review-item.jsx';

// ----------------------------------------------------------------------

export function ActualiteReviewList({ reviews }) {
  return (
    <>
      {reviews.map((review) => (
        <ActualiteReviewItem key={review.id} review={review} />
      ))}

      <Pagination
        count={10}
        sx={{
          mx: 'auto',
          [`& .${paginationClasses.ul}`]: { my: 5, mx: 'auto', justifyContent: 'center' },
        }}
      />
    </>
  );
}
