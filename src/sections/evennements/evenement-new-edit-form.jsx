import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMemo, useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import { useRouter } from 'src/routes/hooks';
import { PRODUCT_CATEGORY_GROUP_OPTIONS } from 'src/_mock';
import { toast } from 'src/components/snackbar';
import { Form, Field, schemaHelper } from 'src/components/hook-form';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { Select, InputLabel, FormControl, MenuItem, Checkbox, ListItemText } from '@mui/material';

// Schéma de validation
export const NewLivreSchema = zod.object({
  titre: zod.string().min(1, { message: 'Le titre est obligatoire!' }),
  description: schemaHelper.editor().optional(),
  date: zod.string().min(1, { message: 'La date est obligatoire!' }), // Rend la date obligatoire
  lieu: zod.string().min(1, { message: 'Le lieu est obligatoire!' }),
  selectedParticipants: zod.array(zod.string()).nonempty({ message: 'Au moins un participant doit être sélectionné.' }),
  auteur_id: zod.string().min(1, { message: 'L\'auteur est obligatoire!' }),
});


export function EvenementNewEditForm({ evenement }) {
  const router = useRouter();
  const [date, setDate] = useState(null);

  const defaultValues = useMemo(() => ({
    titre: evenement?.titre || '',
    description: evenement?.description || '',
    date: evenement?.date || '',
    lieu: evenement?.lieu || '',
    selectedParticipants: [],
    auteur_id: evenement?.auteur_id // Initialisation des participants
  }), [evenement]);

  const methods = useForm({
    resolver: zodResolver(NewLivreSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
    setValue,
    watch,
  } = methods;

  useEffect(() => {
    if (evenement) reset(defaultValues);
  }, [evenement, defaultValues, reset]);

  const onSubmit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      toast.success(evenement ? 'Mise à jour réussie!' : 'Création réussie!');
      router.push('/dashboard/evenements'); // Modifie le chemin si besoin
      console.info('DATA', data);
    } catch (error) {
      console.error(error);
    }
  });

  const participants = [
    { value: 'Participant 1', label: 'Participant 1' },
    { value: 'Participant 2', label: 'Participant 2' },
    { value: 'Participant 3', label: 'Participant 3' },
    { value: 'Participant 4', label: 'Participant 4' },
    { value: 'Participant 5', label: 'Participant 5' },
  ];

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        {/* Détails */}
        <Card>
          <Divider />
          <Stack spacing={3} sx={{ p: 3 }}>
            <Field.Text name="titre" label="Titre de l'événement" />
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Description</Typography>
              <Field.Editor name="description" sx={{ maxHeight: 480 }} />
            </Stack>
          </Stack>
        </Card>

        {/* Propriétés */}
        <Card>
          <Divider />
          <Stack spacing={3} sx={{ p: 3 }}>
            <Box display="grid" gridTemplateColumns={{ xs: 'repeat(1, 1fr)', md: 'repeat(2, 1fr)' }} gap={2}>
              <Field.Text name="lieu" label="Lieu de l'événement" />
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  label="Date de l'événement"
                  value={date}
                  onChange={setDate}
                  renderInput={(params) => <Field.Text {...params} fullWidth />}
                />
              </LocalizationProvider>
            </Box>
          </Stack>
        </Card>
        {/* Sélection d'auteur */}
        <Card>
  <Stack spacing={3} sx={{ p: 3 }}>
    <Field.Select native name="id_auteur" label="Sélectionner un auteur" InputLabelProps={{ shrink: true }}>
      {/* Remplace PRODUCT_CATEGORY_GROUP_OPTIONS par ta propre liste */}
      {[
        { group: 'Écrivains', classify: ['Auteur 1', 'Auteur 2', 'Auteur 3'] },
        { group: 'Éditeurs', classify: ['Éditeur 1', 'Éditeur 2'] },
      ].map((category) => (
        <optgroup key={category.group} label={category.group}>
          {category.classify.map((classify) => (
            <option key={classify} value={classify}>
              {classify}
            </option>
          ))}
        </optgroup>
      ))}
    </Field.Select>
  </Stack>
</Card>


        {/* Sélection des participants */}
        <Card>
          <Stack spacing={3} sx={{ p: 3 }}>
            <FormControl fullWidth>
              <InputLabel>Sélectionner une liste des participants</InputLabel>
              <Select
                multiple
                value={watch('selectedParticipants')}
                onChange={(event) => {
                  const selectedValues = event.target.value;
                  setValue('selectedParticipants', selectedValues);
                }}
                renderValue={(selected) => selected.join(', ')}
              >
                {participants.map((participant) => (
                  <MenuItem key={participant.value} value={participant.value}>
                    <Checkbox checked={watch('selectedParticipants').includes(participant.value)} />
                    <ListItemText primary={participant.label} />
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>
        </Card>

        {/* Actions */}
        <Stack spacing={3} direction="row" alignItems="center" flexWrap="wrap">
          <FormControlLabel control={<Switch defaultChecked />} label="Publier" sx={{ pl: 3, flexGrow: 1 }} />
          <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting}>
            {!evenement ? 'Créer l\'événement' : 'Enregistrement en cours'}
          </LoadingButton>
        </Stack>
      </Stack>
    </Form>
  );
}
