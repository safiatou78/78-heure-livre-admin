'use client';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';

// ----------------------------------------------------------------------

export function AuteurDetails({ author }) {
  if (!author) {
    return <div>Chargement...</div>;
  }

  return (
    <Card sx={{ p: 3 }}>
      <Stack spacing={3}>
        <Box display="flex" alignItems="center">
          <Avatar alt={author.biographie} src={author.photo} sx={{ width: 100, height: 100 }} />
          <Box sx={{ ml: 3 }}>
            <Typography variant="h4">{author.telephone}</Typography>
            <Typography variant="subtitle1" sx={{ color: 'text.secondary' }}>
              {author.nationalite}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {author.role}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {author.statut}
            </Typography>
            
          </Box>
        </Box>

        <Divider />

        <Box>
          <Typography variant="h6" gutterBottom>
            Followers
          </Typography>
          <List>
            {author.followers.map((follower, index) => (
              <ListItem key={index}>
                <ListItemAvatar>
                  <Avatar alt={follower.name} src={follower.avatarUrl} />
                </ListItemAvatar>
                <ListItemText primary={follower.name} secondary={follower.email} />
              </ListItem>
            ))}
          </List>
        </Box>

        <Divider />

        <Box>
          <Typography variant="h6" gutterBottom>
            Livres Partagés
          </Typography>
          <List>
            {author.sharedBooks.map((book, index) => (
              <ListItem key={index}>
                <ListItemText primary={book.title} secondary={book.description} />
              </ListItem>
            ))}
          </List>
        </Box>
      </Stack>
    </Card>
  );
}
