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
  contenu: schemaHelper.editor().optional(),
  image_associe: zod.string().min(1, { message: 'L\'image associée est obligatoire!' }),
  video_associe: zod.string().min(1, { message: 'La vidéo associée est obligatoire!' }),
  selectedParticipants: zod.number(),
 
});


export function ActualitesNewEditForm({ actualite }) {
  const router = useRouter();
  const [date, setDate] = useState(null);
 

  const [selectedImage, setSelectedImage] = useState(null);

  const handleImageChange = (event) => {
    // Set the selected image
    setSelectedImage(event.target.files[0]);
  };
  const [selectedVideo, setSelectedVideo] = useState(null);

  // Define the handleVideoChange function
  const handleVideoChange = (event) => {
    setSelectedVideo(event.target.files[0]);
  };


  const defaultValues = useMemo(() => ({
    titre: actualite?.titre || '',
    contenu: actualite?.contenu || '',
    image_associe: actualite?.image_associe || '',
    video_associe: actualite?.video_associe || '',
    statut: actualite?.statut || '',
    id_user: actualite?.id_user ,// Initialisation des participants
    selectedParticipants: actualite?.selectedParticipants || []
  }), [actualite]);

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
    if (actualite) reset(defaultValues);
  }, [actualite, defaultValues, reset]);

  const onSubmit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      toast.success(actualite ? 'Mise à jour réussie!' : 'Création réussie!');
      router.push('/dashboard/actualites'); // Modifie le chemin si besoin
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
            <Field.Text name="titre" label="Titre de l'actualite" />
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Contenu</Typography>
              <Field.Editor name="contenu" sx={{ maxHeight: 480 }} />
            </Stack>
          </Stack>
        </Card>

        {/* Propriétés */}
        <Card>
          <Divider />
          <Stack spacing={3} sx={{ p: 3 }}>
            <Box display="grid" gridTemplateColumns={{ xs: 'repeat(1, 1fr)', md: 'repeat(2, 1fr)' }} gap={2}>
            <label htmlFor="image_associe">Téléchargez une image :</label>
            <input
              type="file"
              id="imageUpload"
              accept="image/*"
              onChange={handleImageChange}
            />
            {selectedImage && (
              <div>
                <p>Image sélectionnée : {selectedImage.name}</p>
              </div>
            )}
            
           

             
            </Box>
           
          </Stack>
          
        </Card>
        <Card>
         <Divider />
          <Stack spacing={3} sx={{ p: 3 }}>
            <Box display="grid" gridTemplateColumns={{ xs: 'repeat(1, 1fr)', md: 'repeat(2, 1fr)' }} gap={2}>
                <label htmlFor="video_associe">Téléchargez une video :</label>
                <input
                  type="file"
                  id="videoUpload"
                  accept="video/*"
                  onChange={handleVideoChange}
                />
                {selectedVideo && (
                  <div>
                    <p>Vidéo sélectionnée : {selectedVideo.name}</p>
                  </div>
                )}
              </Box>
            </Stack>
        </Card>
        {/* Sélection d'auteur */}
  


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
            {!actualite ? 'Publier ' : 'Enregistrement en cours'}
          </LoadingButton>
        </Stack>
      </Stack>
    </Form>
  );
}
