import Pagination, { paginationClasses } from '@mui/material/Pagination';

import { LivreReviewItem } from './livre-review-item';

// ----------------------------------------------------------------------

export function LivreReviewList({ reviews }) {
  return (
    <>
      {reviews.map((review) => (
        <LivreReviewItem key={review.id} review={review} />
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
