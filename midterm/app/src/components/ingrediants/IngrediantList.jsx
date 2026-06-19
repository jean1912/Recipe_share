import React, { useState, useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Collapse,
  IconButton,
  Box,
  Typography,
  TextField,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { useIngrediants } from "../../context/IngrediantContext";
import IngrediantService from "../../services/IngrediantService";

const IngrediantList = () => {
  const { ingrediants, setIngrediants } = useIngrediants();
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  const filteredIngrediants = useMemo(() => {
    if (!Array.isArray(ingrediants)) return [];
    return ingrediants.filter((ing) =>
      ing.ingrediantName.toLowerCase().includes(search.toLowerCase())
    );
  }, [ingrediants, search]);

  const toggleSelected = (id) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  const handleAddToList = async (id) => {
    const updated = ingrediants.map((item) =>
      item.ingrediantId === id ? { ...item, addToList: true } : item
    );
    setIngrediants(updated);

    try {
      await IngrediantService.updateIngrediant(id, { addToList: true });
    } catch (error) {
      console.error("❌ Failed to update addToList:", error);
    }
  };

  return (
    <div
      className="flex items-center justify-center"
      style={{
        backgroundColor: "#4CAF50",
        minHeight: "100vh",
        padding: "2rem",
      }}
    >
      <div
        className="rounded-xl p-6 shadow-2xl w-full max-w-5xl"
        style={{
          backgroundColor: "#4CAF50",
          border: "1px solid #388E3C",
          color: "white",
        }}
      >
        <Typography
          variant="h4"
          className="font-extrabold mb-6 text-center"
          style={{ color: "white" }}
        >
          Ingrediant List
        </Typography>

        <TextField
          fullWidth
          variant="outlined"
          label="Search ingrediants..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{
            mb: 3,
            backgroundColor: "white",
            borderRadius: "4px",
          }}
        />

        <TableContainer component={Paper}>
          <Table aria-label="collapsible table">
            <TableHead>
              <TableRow>
                <TableCell />
                <TableCell>Ingrediant</TableCell>
                <TableCell>Category</TableCell>
                <TableCell align="right">Price</TableCell>
                <TableCell align="center">Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredIngrediants.map((ing) => (
                <React.Fragment key={ing.ingrediantId}>
                  <TableRow>
                    <TableCell>
                      <IconButton size="small" onClick={() => toggleSelected(ing.ingrediantId)}>
                        {selectedId === ing.ingrediantId ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
                      </IconButton>
                    </TableCell>
                    <TableCell>{ing.ingrediantName}</TableCell>
                    <TableCell>{ing.ingrediantCategory || "N/A"}</TableCell>
                    <TableCell align="right">${ing.ingrediantPrice || "N/A"}</TableCell>
                    <TableCell align="center">
                      {ing.addToList ? (
                        <span style={{ color: "#C8E6C9", fontWeight: 600 }}>✅ In List</span>
                      ) : (
                        <span style={{ color: "#F1F8E9" }}>Not Added</span>
                      )}
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={5}>
                      <Collapse in={selectedId === ing.ingrediantId} timeout="auto" unmountOnExit>
                        <Box margin={2}>
                          <Typography variant="subtitle1" gutterBottom component="div" style={{ color: "white" }}>
                            Details
                          </Typography>
                          <Typography variant="body2">
                            <strong>ID:</strong> {ing.ingrediantId}
                          </Typography>
                          <Typography variant="body2">
                            <strong>Description:</strong> {ing.ingrediantDescription || "N/A"}
                          </Typography>
                          <Box mt={2}>
                            <button
                              onClick={() => handleAddToList(ing.ingrediantId)}
                              disabled={ing.addToList}
                              style={{
                                backgroundColor: "white",
                                color: "#4CAF50",
                                padding: "0.5rem 1rem",
                                borderRadius: "8px",
                                cursor: ing.addToList ? "not-allowed" : "pointer",
                                opacity: ing.addToList ? 0.7 : 1,
                                fontWeight: 600,
                              }}
                            >
                              {ing.addToList ? "✅ Added to Shopping List" : "Add to Shopping List"}
                            </button>
                          </Box>
                        </Box>
                      </Collapse>
                    </TableCell>
                  </TableRow>
                </React.Fragment>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
    </div>
  );
};

export default IngrediantList;
