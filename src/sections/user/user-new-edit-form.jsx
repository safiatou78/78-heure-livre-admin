import { z as zod } from 'zod';
import { useMemo } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, Controller } from 'react-hook-form';
import { isValidPhoneNumber } from 'react-phone-number-input/input';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Switch from '@mui/material/Switch';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import FormControlLabel from '@mui/material/FormControlLabel';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { fData } from 'src/utils/format-number';

import { Label } from 'src/components/label';
import { toast } from 'src/components/snackbar';
import { Form, Field, schemaHelper } from 'src/components/hook-form';

// ----------------------------------------------------------------------

export const NewUserSchema = zod.object({
  photo: schemaHelper.file({
    message: { required_error: 'Photo obligatoire!' },
  }),
  nom: zod.string().min(1, { message: 'Nom obligatoire!' }),
  prenom: zod.string().min(1, { message: 'Prenom obligatoire!' }),
  e_mail: zod
    .string()
    .min(1, { message: 'Email obligatoire!' })
    .email({ message: 'Email doit etre une adresse mail valide!' }),
  telephone: schemaHelper.telephone({ isValidPhoneNumber }),
  
  addresse: zod.string().min(1, { message: 'Addresse obligatoire!' }),
  role: zod.string().min(1, { message: 'Role is required!' }),
  m_pass: zod.string().min(1, { message: 'mot de passe obligatoire!' }),
  confirme: zod.string().min(1, { message: 'confirmation obligatoire!' }),

  status: zod.string(),
  isVerified: zod.boolean(),
});

// ----------------------------------------------------------------------

export function UserNewEditForm({ currentUser }) {
  const router = useRouter();

  const defaultValues = useMemo(
    () => ({
      status: currentUser?.status || '',
      photo: currentUser?.avatarUrl || null,
      isVerified: currentUser?.isVerified || true,
      nom: currentUser?.name || '',
      prenom: currentUser?.name || '',
      e_mail: currentUser?.email || '',
      telephone: currentUser?.phoneNumber || '',
      address: currentUser?.address || '',
      m_pass: currentUser?.zipCode || '',
      role: currentUser?.role || '',
    }),
    [currentUser]
  );

  const methods = useForm({
    mode: 'onSubmit',
    resolver: zodResolver(NewUserSchema),
    defaultValues,
  });

  const {
    reset,
    watch,
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const values = watch();

  const onSubmit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      toast.success(currentUser ? 'Mis à jour en succes!' : 'Creation en succes!');
      router.push(paths.dashboard.user.list);
      console.info('DATA', data);
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Grid container spacing={3}>
        <Grid xs={12} md={4}>
          <Card sx={{ pt: 10, pb: 5, px: 3 }}>
            {currentUser && (
              <Label
                color={
                  (values.status === 'active' && 'success') ||
                  (values.status === 'inactif' && 'error') ||
                  'warning'
                }
                sx={{ position: 'absolute', top: 24, right: 24 }}
              >
                {values.status}
              </Label>
            )}

            <Box sx={{ mb: 5 }}>
              <Field.UploadAvatar
                name="photo"
                maxSize={3145728}
                helperText={
                  <Typography
                    variant="caption"
                    sx={{
                      mt: 3,
                      mx: 'auto',
                      display: 'block',
                      textAlign: 'center',
                      color: 'text.disabled',
                    }}
                  >
                    Autorisé *.jpeg, *.jpg, *.png, *.gif
                    <br /> max size of {fData(3145728)}
                  </Typography>
                }
              />
            </Box>

            {currentUser && (
              <FormControlLabel
                labelPlacement="start"
                control={
                  <Controller
                    name="status"
                    control={control}
                    render={({ field }) => (
                      <Switch
                        {...field}
                        checked={field.value !== 'active'}
                        onChange={(event) =>
                          field.onChange(event.target.checked ? 'inactif' : 'active')
                        }
                      />
                    )}
                  />
                }
                label={
                  <>
                    <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                      Inactif
                    </Typography>
                    
                  </>
                }
                sx={{
                  mx: 0,
                  mb: 3,
                  width: 1,
                  justifyContent: 'space-between',
                }}
              />
            )}

            <Field.Switch
              name="isVerified"
              labelPlacement="start"
              label={
                <>
                  <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                    Email verifier
                  </Typography>
                 
                </>
              }
              sx={{ mx: 0, width: 1, justifyContent: 'space-between' }}
            />

           
          </Card>
        </Grid>

        <Grid xs={12} md={8}>
          <Card sx={{ p: 7 }}>
            <Box
              rowGap={3}
              columnGap={2}
              display="grid"
              gridTemplateColumns={{
                xs: 'repeat(1, 1fr)',
                sm: 'repeat(2, 1fr)',
              }}
            >
              <Field.Text name="name" label="Nom" />
              <Field.Text name="prenom" label="Prenom" />
              <Field.Text name="e_mail" label="Adresse Email" />
              <Field.Text name="address" label="Addresse" />
              <Field.Text name="zipCode" label="Mot de passe" />
              <Field.Text name="confurme" label="Confurmation" />
              <Field.CountrySelect
                fullWidth
                name="role"
                label="Role"
                placeholder="Selectionner des roles"
              />
            </Box>
            <Stack 
              direction="row" 
              justifyContent="flex-end" 
              alignItems="center" 
              spacing={2} // pour gérer l'espace entre les boutons
              sx={{ mt: 3 }}
            >
              {currentUser && (
                <Button variant="soft" color="error">
                  Supprimer
                </Button>
              )}
              <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
                {!currentUser ? 'Créer' : 'Modifier'}
              </LoadingButton>
            </Stack>

          </Card>
        </Grid>
      </Grid>
    </Form>
  );
}
