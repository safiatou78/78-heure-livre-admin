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

import { ActualiteDetailsReview } from '../actualite-details-review';
import { ActualiteDetailsSummary } from '../actualite-details-summary';
import { ActivitesDetailsToolbar } from '../activite-details-toolbar';
import { ActualiteDetailsCarousel } from '../actualite-details-carousel';
import { ActualiteDetailsDescription } from '../actualite-details-description';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export function ActualitesDetailsView({ actualite }) {
  const tabs = useTabs('description');

  const [publish, setPublish] = useState('');

  useEffect(() => {
    if (actualites) {
      setPublish(actualites?.publish);
    }
  }, [actualites]);

  const handleChangePublish = useCallback((newValue) => {
    setPublish(newValue);
  }, []);

  return (
    <DashboardContent>
      <ActivitesDetailsToolbar
        backLink={paths.dashboard.actualites.root}
        editLink={paths.dashboard.actualites.edit(`${actualite?.id}`)}
        liveLink={paths.dashboard.actualites.details(`${actualite?.id}`)}
        publish={publish}
        onChangePublish={handleChangePublish}
        publishOptions={PRODUCT_PUBLISH_OPTIONS}
      />

      <Grid container spacing={{ xs: 3, md: 5, lg: 8 }}>
        <Grid xs={12} md={6} lg={7}>
          <ActualiteDetailsCarousel images={actualite?.images ?? []} />
        </Grid>

        <Grid xs={12} md={6} lg={5}>
          {actualite && <ActualiteDetailsSummary disableActions actualite={actualite} />}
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
            { value: 'avis', label: `Avis (${actualite?.avis.length})` },
          ].map((tab) => (
            <Tab key={tab.value} value={tab.value} label={tab.label} />
          ))}
        </Tabs>

        {tabs.value === 'description' && (
          <ActualiteDetailsDescription description={actualite?.description ?? ''} />
        )}

        {tabs.value === 'avis' && (
          <ActualiteDetailsReview
            ratings={actualite?.ratings ?? []}
            avis={actualite?.avis ?? []}
            totalRatings={actualite?.totalRatings ?? 0}
            totalReviews={actualite?.totalReviews ?? 0}
          />
        )}
      </Card>
    </DashboardContent>
  );
}
