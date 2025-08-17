import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { Container, Typography, CircularProgress, Button, Box } from "@mui/material";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/${id}`)
      .then(res => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, [id]);

  if (loading) return <CircularProgress sx={{ mt: 5 }} />;

  return (
    <Container sx={{ mt: 4 }}>
      <Button component={Link} to="/" variant="outlined" sx={{ mb: 2 }}>
        ← Quay lại
      </Button>
      <Box sx={{ display: "flex", gap: 4 }}>
        <Box sx={{ flex: 1 }}>
          <img src={product.image} alt={product.title} style={{ width: "100%", maxHeight: "400px", objectFit: "contain" }} />
        </Box>
        <Box sx={{ flex: 2 }}>
          <Typography variant="h4" gutterBottom>{product.title}</Typography>
          <Typography variant="h6" color="primary" gutterBottom>${product.price}</Typography>
          <Typography variant="body1" gutterBottom>{product.description}</Typography>
          <Typography variant="subtitle1" color="text.secondary">Category: {product.category}</Typography>
        </Box>
      </Box>
    </Container>
  );
}

export default ProductDetail;
