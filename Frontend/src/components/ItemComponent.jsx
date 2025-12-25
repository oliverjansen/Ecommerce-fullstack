import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

export default function Item() {
  return (
    <Card sx={{ with: 345 }} className='border-red-500'>
      <CardMedia
        component="img"
        sx={{
          maxWidth: "auto",      // maximum width
          maxHeight: 140,       // maximum height
          margin: "0 auto",     // center horizontally
          objectFit: "cover",   // cover the area without distortion
          display: "block",     // needed for horizontal centering
        }}
        image={"/images/sample.jpg"}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          Lizard
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Lizards are a widespread group of squamate reptiles, with over 6,000
          species, ranging across all continents except Antarctica
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Add to Cart</Button>
        <Button size="small">Buy</Button>
      </CardActions>
    </Card>
  );
}