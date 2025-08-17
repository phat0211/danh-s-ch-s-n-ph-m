import { Card, CardContent, CardMedia, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <Card sx={{ maxWidth: 345, height: "100%", display: "flex", flexDirection: "column" }}>
      <CardMedia
        component="img"
        alt={product.title}
        height="200"
        image={product.image}
        sx={{ objectFit: "contain", p: 2 }}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h6" noWrap>
          {product.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          ${product.price}
        </Typography>
      </CardContent>
      <Button
        component={Link}
        to={`/products/${product.id}`}
        size="small"
        sx={{ m: 1 }}
        variant="contained"
      >
        Xem chi tiết
      </Button>
    </Card>
  );
}

export default ProductCard;
