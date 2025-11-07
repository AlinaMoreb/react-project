import React from 'react';
import { Card, CardActionArea, CardContent, CardMedia, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

export default function CategoryCard({ category }) {
  return (
    <Card sx={{ maxWidth: 250 }}>
      <CardActionArea component={Link} to={`/category/${category.id}`}>
        {/* Картинка категории */}
        <CardMedia
          component="img"
          height="140"
          image={category.image ? `http://localhost:3333${category.image}` : '/placeholder.png'}
          alt={category.title || category.name}
        />
        {/* Название и описание */}
        <CardContent>
          <Typography gutterBottom variant="h6" component="div">
            {category.title || category.name}
          </Typography>
          {category.description && (
            <Typography variant="body2" color="text.secondary">
              {category.description}
            </Typography>
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

