import React from "react";
import { AppBar, Toolbar, Typography, Button, Container, Box, Grid, Card, CardContent } from "@mui/material";

export default function SiteLindo() {
  return (
    <Box sx={{ bgcolor: "#0a0a0a", color: "#fff", minHeight: "100vh" }}>
      {/* Cabeçalho */}
      <AppBar position="static" sx={{ bgcolor: "#111" }}>
        <Toolbar>
          <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: "bold", letterSpacing: 2 }}>
            ✦ LUNTRIX ✦
          </Typography>
          <Button color="inherit">Início</Button>
          <Button color="inherit">Sobre</Button>
          <Button color="inherit">Projetos</Button>
          <Button color="inherit">Contato</Button>
        </Toolbar>
      </AppBar>

      {/* Hero Section */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          textAlign: "center",
          py: 12,
          background: "linear-gradient(135deg, #111 0%, #1e1e1e 100%)",
        }}
      >
        <Typography variant="h2" sx={{ fontWeight: "bold", mb: 2 }}>
          O Futuro é Agora
        </Typography>
        <Typography variant="h6" sx={{ mb: 4, color: "#aaa", maxWidth: 600 }}>
          Bem-vindo ao novo mundo digital — onde inovação, arte e tecnologia se encontram em harmonia.
        </Typography>
        <Button
          variant="contained"
          sx={{
            bgcolor: "#6200ea",
            ":hover": { bgcolor: "#7c4dff" },
            px: 4,
            py: 1.5,
            borderRadius: "2rem",
            textTransform: "none",
            fontSize: "1.1rem",
          }}
        >
          Explorar Agora
        </Button>
      </Box>

      {/* Seção de Cards */}
      <Container sx={{ py: 10 }}>
        <Grid container spacing={4}>
          {["Design Visionário", "Tecnologia Avançada", "Experiência Única"].map((title, i) => (
            <Grid item xs={12} md={4} key={i}>
              <Card
                sx={{
                  bgcolor: "#1c1c1c",
                  color: "#fff",
                  borderRadius: "1rem",
                  boxShadow: "0 0 20px rgba(255,255,255,0.05)",
                  transition: "0.3s",
                  ":hover": { transform: "translateY(-10px)", boxShadow: "0 0 40px rgba(98,0,234,0.3)" },
                }}
              >
                <CardContent>
                  <Typography variant="h5" sx={{ mb: 2, color: "#7c4dff", fontWeight: "bold" }}>
                    {title}
                  </Typography>
                  <Typography sx={{ color: "#bbb" }}>
                    Um toque de criatividade aliado à tecnologia mais avançada. Transformamos ideias em experiências.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Rodapé */}
      <Box sx={{ textAlign: "center", py: 4, bgcolor: "#111", borderTop: "1px solid #222" }}>
        <Typography variant="body2" sx={{ color: "#777" }}>
          © 2025 Luntrix. Todos os direitos reservados.
        </Typography>
      </Box>
    </Box>
  );
}