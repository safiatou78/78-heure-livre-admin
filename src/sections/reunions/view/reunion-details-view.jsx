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

import { ReunionDetailsReview } from '../reunion-details-review';
import { ReunionDetailsSummary } from '../reunion-details-summary';
import { ReunionDetailsToolbar } from '../reunion-details-toolbar';
import { ReunionDetailsCarousel } from '../reunion-details-carousel';
import { ReunionDetailsDescription } from '../reunion-details-description';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export function ReunionDetailsView({ reunion }) {
  const tabs = useTabs('description');

  const [publish, setPublish] = useState('');

  useEffect(() => {
    if (reunion) {
      setPublish(reunion?.publish);
    }
  }, [reunion]);

  const handleChangePublish = useCallback((newValue) => {
    setPublish(newValue);
  }, []);

  return (
    <DashboardContent>
      <ReunionDetailsToolbar
        backLink={paths.dashboard.reunions.root}
        editLink={paths.dashboard.reunions.edit(`${reunion?.id}`)}
        liveLink={paths.dashboard.reunions.details(`${reunion?.id}`)}
        publish={publish}
        onChangePublish={handleChangePublish}
        publishOptions={PRODUCT_PUBLISH_OPTIONS}
      />

      <Grid container spacing={{ xs: 3, md: 5, lg: 8 }}>
        <Grid xs={12} md={6} lg={7}>
          <ReunionDetailsCarousel images={reunion?.images ?? []} />
        </Grid>

        <Grid xs={12} md={6} lg={5}>
          {reunion && <ReunionDetailsSummary disableActions reunion={reunion} />}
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
            { value: 'avis', label: `Avis (${reunion?.avis.length})` },
          ].map((tab) => (
            <Tab key={tab.value} value={tab.value} label={tab.label} />
          ))}
        </Tabs>

        {tabs.value === 'description' && (
          <ReunionDetailsDescription description={reunion?.description ?? ''} />
        )}

        {tabs.value === 'avis' && (
          <ReunionDetailsReview
            ratings={reunion?.ratings ?? []}
            avis={reunion?.avis ?? []}
            totalRatings={reunion?.totalRatings ?? 0}
            totalReviews={reunion?.totalReviews ?? 0}
          />
        )}
      </Card>
    </DashboardContent>
  );
}
