import Pagination, { paginationClasses } from '@mui/material/Pagination';

import { EvenementReviewItem } from './evenement-review-item.jsx';

// ----------------------------------------------------------------------

export function EvenementReviewList({ reviews }) {
  return (
    <>
      {reviews.map((review) => (
        <EvenementReviewItem key={review.id} review={review} />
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
