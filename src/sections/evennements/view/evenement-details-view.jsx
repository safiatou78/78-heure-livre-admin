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

import { EvenementDetailsReview } from '../evenement-details-review';
import { EvenementDetailsSummary } from '../evenement-details-summary';
import { EvenementDetailsToolbar } from '../evenement-details-toolbar';
import { EvenementDetailsCarousel } from '../evenement-details-carousel';
import { EvenementDetailsDescription } from '../evenement-details-description';

// ----------------------------------------------------------------------



// ----------------------------------------------------------------------

export function EvenementDetailsView({ evenement }) {
  const tabs = useTabs('description');

  const [publish, setPublish] = useState('');

  useEffect(() => {
    if (evenement) {
      setPublish(evenement?.publish);
    }
  }, [evenement]);

  const handleChangePublish = useCallback((newValue) => {
    setPublish(newValue);
  }, []);

  return (
    <DashboardContent>
      <EvenementDetailsToolbar
        backLink={paths.dashboard.evennements.root}
        editLink={paths.dashboard.evennements.edit(`${evenement?.id}`)}
        liveLink={paths.dashboard.evennements.details(`${evenement?.id}`)}
        publish={publish}
        onChangePublish={handleChangePublish}
        publishOptions={PRODUCT_PUBLISH_OPTIONS}
      />

      <Grid container spacing={{ xs: 3, md: 5, lg: 8 }}>
        <Grid xs={12} md={6} lg={7}>
          <EvenementDetailsCarousel images={evenement?.images ?? []} />
        </Grid>

        <Grid xs={12} md={6} lg={5}>
          {evenement && <EvenementDetailsSummary disableActions evenement={evenement} />}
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
            { value: 'avis', label: `Avis (${evenement?.avis.length})` },
          ].map((tab) => (
            <Tab key={tab.value} value={tab.value} label={tab.label} />
          ))}
        </Tabs>

        {tabs.value === 'description' && (
          <EvenementDetailsDescription description={evenement?.description ?? ''} />
        )}

        {tabs.value === 'avis' && (
          <EvenementDetailsReview
            ratings={evenement?.ratings ?? []}
            avis={evenement?.avis ?? []}
            totalRatings={evenement?.totalRatings ?? 0}
            totalReviews={evenement?.totalReviews ?? 0}
          />
        )}
      </Card>
    </DashboardContent>
  );
}
