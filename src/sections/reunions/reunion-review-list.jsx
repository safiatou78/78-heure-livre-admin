import Pagination, { paginationClasses } from '@mui/material/Pagination';

import { ReunionReviewItem } from './reunion-review-item.jsx';

// ----------------------------------------------------------------------

export function ReunionReviewList({ reviews }) {
  return (
    <>
      {reviews.map((review) => (
        <ReunionReviewItem key={review.id} review={review} />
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
