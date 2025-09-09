'use client';

import { useState, useEffect, useCallback } from 'react';

import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';

import { useTabs } from 'src/hooks/use-tabs';

import { varAlpha } from 'src/theme/styles';
import { PRODUCT_PUBLISH_OPTIONS } from 'src/_mock';
import { DashboardContent } from 'src/layouts/dashboard';

import { Iconify } from 'src/components/iconify';

import { LivreDetailsReview } from '../livre-details-review';
import { LIvreDetailsSummary } from '../livre-details-summary';
import { LivreDetailsToolbar } from '../livre-details-toolbar';
import { LivreDetailsCarousel } from '../livre-details-carousel';
import { LivreDetailsDescription } from '../livre-details-description';

// ----------------------------------------------------------------------



// ----------------------------------------------------------------------

export function LivreDetailsView({ livre }) {
  const tabs = useTabs('description');

  const [publish, setPublish] = useState('');

  useEffect(() => {
    if (livre) {
      setPublish(livre?.publish);
    }
  }, [livre]);

  const handleChangePublish = useCallback((newValue) => {
    setPublish(newValue);
  }, []);

  return (
    <DashboardContent>
      <LivreDetailsToolbar
        backLink={paths.dashboard.livre.root}
        editLink={paths.dashboard.livre.edit(`${livre?.id}`)}
        liveLink={paths.dashboard.livre.details(`${livre?.id}`)}
        publish={publish}
        onChangePublish={handleChangePublish}
        publishOptions={PRODUCT_PUBLISH_OPTIONS}
      />

      <Grid container spacing={{ xs: 3, md: 5, lg: 8 }}>
        <Grid xs={12} md={6} lg={7}>
          <LivreDetailsCarousel images={livre?.images ?? []} />
        </Grid>

        <Grid xs={12} md={6} lg={5}>
          {livre && <LIvreDetailsSummary disableActions livre={livre} />}
        </Grid>
      </Grid>

     

      <Card>
        <Tabs
          value={tabs.value}
          onChange={tabs.onChange}
          sx={{
            px: 3,
            boxShadow: (theme) =>
              `inset 0 -2px 0 0 ${varAlpha(theme.vars.palette.grey['500Channel'], 0.08)}`,
          }}
        >
          {[
            { value: 'description', label: 'Description' },
            { value: 'avis', label: `Avis (${livre?.avis.length})` },
          ].map((tab) => (
            <Tab key={tab.value} value={tab.value} label={tab.label} />
          ))}
        </Tabs>

        {tabs.value === 'description' && (
          <LivreDetailsDescription description={livre?.description ?? ''} />
        )}

        {tabs.value === 'avis' && (
          <LivreDetailsReview
            ratings={livre?.ratings ?? []}
            avis={livre?.avis ?? []}
            totalRatings={livre?.totalRatings ?? 0}
            totalReviews={livre?.totalReviews ?? 0}
          />
        )}
      </Card>
    </DashboardContent>
  );
}
