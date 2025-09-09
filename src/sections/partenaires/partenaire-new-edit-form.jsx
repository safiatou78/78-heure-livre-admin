import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMemo, useState, useEffect, useCallback } from 'react';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
import Divider from '@mui/material/Divider';
import { isValidPhoneNumber } from 'react-phone-number-input/input';
import {
  _tags,
  PRODUCT_CATEGORY_GROUP_OPTIONS,
} from 'src/_mock';

import { toast } from 'src/components/snackbar';
import { Form, Field, schemaHelper } from 'src/components/hook-form';

// ----------------------------------------------------------------------

export const NewPartenaireSchema = zod.object({
  nom: zod.string().min(1, { message: ' le titre est obligatoire!' }),
  type: zod.string().min(1, { message: ' le type est obligatoire!' }),
  description: schemaHelper.editor().optional(),
  contact: schemaHelper.telephone({ isValidPhoneNumber }),
  adresse: zod.string().min(1, { message: ' l\'adresse est obligatoire!' }),
  siteweb: zod.string().url({ message: ' le site web est invalide!' }),
  saleLabel: zod.object({ enabled: zod.boolean(), content: zod.string() }),
  newLabel: zod.object({ enabled: zod.boolean(), content: zod.string() }),
});

// ----------------------------------------------------------------------

export function PartenairesNewEditForm({ partenaire }) {
  const router = useRouter();



  const defaultValues = useMemo(
    () => ({
      nom: partenaire?.nom || '',
      type: partenaire?.type || '',
      description: partenaire?.description || '',
      contact: partenaire?.contact || '',
      adresse: partenaire?.adresse || '',
      siteweb: partenaire?.siteweb || '',
     
    }),
    [partenaire]
  );

  const methods = useForm({
    resolver: zodResolver(NewPartenaireSchema),
    defaultValues,
  });

  const {
    reset,
    watch,
    setValue,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;



  useEffect(() => {
    if (partenaire) {
      reset(defaultValues);
    }
  }, [partenaire, defaultValues, reset]);

  

  const onSubmit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      toast.success(partenaireq ? 'Update success!' : 'Create success!');
      router.push(paths.dashboard.partenaires.root);
      console.info('DATA', data);
    } catch (error) {
      console.error(error);
    }
  });

  


  
  const renderDetails = (
    <Card>
   

      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text name="nom" label="Nom " />

        <Field.Text name="service" label="Type "  />

        <Stack spacing={1.5}>
          <Typography variant="subtitle2">Description</Typography>
          <Field.Editor name="description" sx={{ maxHeight: 480 }} />
        </Stack>
        <Field.Phone name="contact" label="Contact "  />
        <Field.Text name="adresse" label="Adresse "  />
        <Field.Text name="siteweb" label="Site Web "  />
        
      </Stack>
    </Card>
  );

  

  const renderActions = (
    <Stack spacing={3} direction="row" alignItems="center" flexWrap="wrap">
      

      <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting}>
        {!partenaire ? 'Creation du partenaire' : 'Enregistrement en cour'}
      </LoadingButton>
    </Stack>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        {renderDetails}

     

       

        {renderActions}
      </Stack>
    </Form>
  );
}
