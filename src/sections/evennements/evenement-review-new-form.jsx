import { z as zod } from 'zod';
import { useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

import { Form, Field } from 'src/components/hook-form';

// ----------------------------------------------------------------------

export const ReviewSchema = zod.object({
  rating: zod.number().min(1, 'La note doit être supérieure ou égale à 1!'),
  nomPrenom: zod.string().min(1, { message: 'NomComplet est obligatoire!' }),
  avis: zod.string().min(1, { message: 'Avis est obligatoire!' }),
  email: zod
    .string()
    .min(1, { message: 'Email est obligatoire!' })
    .email({ message: "L'email doit être une adresse email valide !" }),
});

// ----------------------------------------------------------------------

export function EvenementReviewNewForm({ onClose, ...other }) {
  const defaultValues = {
    rating: 0,
    avis: '',
    nomPrenom: '',
    email: '',
  };

  const methods = useForm({
    mode: 'all',
    resolver: zodResolver(ReviewSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      onClose();
      console.info('DATA', data);
    } catch (error) {
      console.error(error);
    }
  });

  const onCancel = useCallback(() => {
    onClose();
    reset();
  }, [onClose, reset]);

  return (
    <Dialog onClose={onClose} {...other}>
      <Form methods={methods} onSubmit={onSubmit}>
        <DialogTitle> Ajouter un avis </DialogTitle>

        <DialogContent>
          <div>
            <Typography variant="body2" sx={{ mb: 1 }}>
            Votre avis sur ce livre:
            </Typography>
            <Field.Rating name="rating" />
          </div>

          <Field.Text name="avis" label="Avis *" multiline rows={3} sx={{ mt: 3 }} />

          <Field.Text name="nomPrenom" label="Nom & prenom *" sx={{ mt: 3 }} />

          <Field.Text name="email" label="Email *" sx={{ mt: 3 }} />
        </DialogContent>

        <DialogActions>
          <Button color="inherit" variant="outlined" onClick={onCancel}>
          Annuler
          </Button>

          <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
          Publier
          </LoadingButton>
        </DialogActions>
      </Form>
    </Dialog>
  );
}
