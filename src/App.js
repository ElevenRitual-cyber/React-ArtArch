import Layout from "./components/Layout";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import AddArtwork from "./components/add_artwork";
import DashBoard from "./components/Dashboard";
import ModelForm from "./components/ModalForm";
import Catalog from "./components/catalog";

function App() {
  return (
    <div className="App">

      <Routes>
        <Route path="/" element={<Layout />}>
        <Route path="dashboard/" element={<DashBoard />} />
               
        <Route path="add_artwork/" element={<AddArtwork/>} />
        <Route path="mode/" element={<ModelForm />} />
        <Route path="/catalog" element={<Catalog/>} />

        </Route>
      </Routes>
    </div>
  );
}

export default App;
