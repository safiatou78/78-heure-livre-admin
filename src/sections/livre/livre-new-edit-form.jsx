import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMemo, useState, useEffect, useCallback } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';
import FormControlLabel from '@mui/material/FormControlLabel';
import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import {
  _tags,
  PRODUCT_CATEGORY_GROUP_OPTIONS,
} from 'src/_mock';

import { toast } from 'src/components/snackbar';
import { Form, Field, schemaHelper } from 'src/components/hook-form';

// ----------------------------------------------------------------------

export const NewLivreSchema = zod.object({
  titre: zod.string().min(1, { message: ' le titre est obligatoire!' }),
  description: schemaHelper.editor().optional(),
  image_couverture: schemaHelper.files({ message: { required_error: 'Image de couverture obligatoire!' } }),
  quantite: zod.number().min(1, { message: 'Quantité est obligatoire!' }),
  prix: zod.number().min(1, { message: 'le prix ne doit pas être inferieur ou égale à  0,00 Gnf' }),
  categorie: zod.string().min(1, { message: ' le categorie est obligatoire!' }),
  saleLabel: zod.object({ enabled: zod.boolean(), content: zod.string() }),
  newLabel: zod.object({ enabled: zod.boolean(), content: zod.string() }),
});

// ----------------------------------------------------------------------

export function LivreNewEditForm({ livre }) {
  const router = useRouter();

  const [includeTaxes] = useState(false);

  const defaultValues = useMemo(
    () => ({
      titre: livre?.titre || '',
      description: livre?.description || '',
      image_couverture: livre?.image_couverture || [],
      prix: livre?.price || 0,
      quantite: livre?.quantite || 0,
      categorie: livre?.categorie || PRODUCT_CATEGORY_GROUP_OPTIONS[0].classify[1],
      newLabel: livre?.newLabel || { enabled: false, content: '' },
      saleLabel: livre?.saleLabel || { enabled: false, content: '' },
    }),
    [livre]
  );

  const methods = useForm({
    resolver: zodResolver(NewLivreSchema),
    defaultValues,
  });

  const {
    reset,
    watch,
    setValue,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const values = watch();

  useEffect(() => {
    if (livre) {
      reset(defaultValues);
    }
  }, [livre, defaultValues, reset]);

  useEffect(() => {
    if (includeTaxes) {
      setValue('taxes', 0);
    } else {
      setValue('taxes', livre?.taxes || 0);
    }
  }, [livre?.taxes, includeTaxes, setValue]);

  const onSubmit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      toast.success(livre ? 'Mis a jour en success!' : 'Creation en success!');
      router.push(paths.dashboard.livre.root);
      console.info('DATA', data);
    } catch (error) {
      console.error(error);
    }
  });

  const handleRemoveFile = useCallback(
    (inputFile) => {
      const filtered = values.images && values.images?.filter((file) => file !== inputFile);
      setValue('image_couverture', filtered);
    },
    [setValue, values.image_couverture]
  );

  const handleRemoveAllFiles = useCallback(() => {
    setValue('image_couverture', [], { shouldValidate: true });
  }, [setValue]);

  
  const renderDetails = (
    <Card>
   

      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text name="titre" label="Titre du livre" />

        {/* <Field.Text name="subDescription" label="Sub description" multiline rows={4} /> */}

        <Stack spacing={1.5}>
          <Typography variant="subtitle2">Description</Typography>
          <Field.Editor name="description" sx={{ maxHeight: 480 }} />
        </Stack>

        <Stack spacing={1.5}>
          <Typography variant="subtitle2">Images</Typography>
          <Field.Upload
            multiple
            thumbnail
            name="image_couverture"
            maxSize={3145728}
            onRemove={handleRemoveFile}
            onRemoveAll={handleRemoveAllFiles}
            onUpload={() => console.info('ON UPLOAD')}
          />
        </Stack>
      </Stack>
    </Card>
  );

  const renderProperties = (
    <Card>
      

      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{ xs: 'repeat(1, 1fr)', md: 'repeat(2, 1fr)' }}
        >
        

          <Field.Text
            name="quantite"
            label="Quantité"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
          />

          <Field.Select native name="categorie" label="Categorie" InputLabelProps={{ shrink: true }}>
            {PRODUCT_CATEGORY_GROUP_OPTIONS.map((category) => (
              <optgroup key={category.group} label={category.group}>
                {category.classify.map((classify) => (
                  <option key={classify} value={classify}>
                    {classify}
                  </option>
                ))}
              </optgroup>
            ))}
          </Field.Select>

          

        </Box>

        
       

        <Divider sx={{ borderStyle: 'dashed' }} />

        
        
      </Stack>
    </Card>
  );

  const renderPricing = (
    <Card>
      
      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text
          name="price"
          label="Prix"
          placeholder="0.00"
          type="number"
          InputLabelProps={{ shrink: true }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Box component="span" sx={{ color: 'text.disabled' }}>
                  Gnf
                </Box>
              </InputAdornment>
            ),
          }}
        />

        

        

       
      </Stack>
    </Card>
  );

  const renderActions = (
    <Stack spacing={3} direction="row" alignItems="center" flexWrap="wrap">
      <FormControlLabel
        control={<Switch defaultChecked inputProps={{ id: 'publish-switch' }} />}
        label="Publish"
        sx={{ pl: 3, flexGrow: 1 }}
      />

      <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting}>
        {!livre ? 'Creation du  livre' : 'Enregistrement en cour'}
      </LoadingButton>
    </Stack>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        {renderDetails}

        {renderProperties}

        {renderPricing}

        {renderActions}
      </Stack>
    </Form>
  );
}
