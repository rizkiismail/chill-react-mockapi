// src/App.jsx
import React, { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";
import SeriesPage from "./pages/SeriesPage";
import FilmPage from "./pages/FilmPage";
import DaftarSayaPage from "./pages/DaftarSayaPage";
import DashboardPage from "./pages/DashboardPage";

import {
  getMovies,
  addMovie,
  updateMovie,
  deleteMovie,
} from "./services/api/movieService";

export default function App() {
  const [view, setView] = useState("login");
  const [mediaItems, setMediaItems] = useState([]);
  const [loading, setLoading] = useState(true);
  console.log("View saat ini:", view);
  const isAuthPage = view === "login" || view === "register";

  // =========================
  // LOAD DATA FIRESTORE
  // =========================
  const loadMovies = async () => {
    try {
      console.log("Mengambil data dari Firestore...");

      const data = await getMovies();

      console.log("Jumlah data Firestore:", data.length);

      setMediaItems(data);
    } catch (error) {
      console.error("Gagal mengambil data Firebase:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMovies();
  }, []);

  // =========================
  // CREATE
  // =========================
  const handleAddItem = async (newMovie) => {
    try {
      const exists = mediaItems.some(
        (movie) =>
          movie.title?.trim().toLowerCase() ===
          newMovie.title?.trim().toLowerCase(),
      );

      if (exists) {
        alert("Film / Series sudah ada");
        return;
      }

      await addMovie(newMovie);

      await loadMovies();
    } catch (error) {
      console.error(error);
    }
  };

  // =========================
  // UPDATE
  // =========================
  const handleUpdateItem = async (updatedItem) => {
    try {
      await updateMovie(updatedItem.firestoreId, updatedItem);

      await loadMovies();
    } catch (error) {
      console.error(error);
    }
  };

  // =========================
  // DELETE
  // =========================
  const handleDeleteItem = async (firestoreId) => {
    try {
      await deleteMovie(firestoreId);

      await loadMovies();
    } catch (error) {
      console.error(error);
    }
  };

  // =========================
  // HAPUS DUPLIKAT BERDASARKAN JUDUL
  // =========================
  const uniqueMovies = mediaItems.filter(
    (movie, index, self) =>
      index ===
      self.findIndex(
        (m) => m.title?.toLowerCase() === movie.title?.toLowerCase(),
      ),
  );

  const handleAddToMyList = async (movie) => {
    try {
      await updateMovie(movie.firestoreId, {
        ...movie,
        isMyList: true,
      });

      await loadMovies();

      alert(`${movie.title} ditambahkan ke Daftar Saya`);
    } catch (error) {
      console.error(error);
    }
  };

  const handleRemoveFromMyList = async (movie) => {
    await updateMovie(movie.firestoreId, {
      ...movie,
      isMyList: false,
    });

    await loadMovies();
  };

  console.log("Jumlah Firestore:", mediaItems.length);

  console.log("Jumlah Setelah Filter:", uniqueMovies.length);

  // =========================
  // LOADING
  // =========================
  if (loading) {
    return (
      <div className="min-h-screen bg-[#181A1C] flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  // =========================
  // DATA
  // =========================
  const originalItems = uniqueMovies;
  const userAdded = [];

  const allFilms = uniqueMovies.filter((item) => item.type === "Film");

  const allSeries = uniqueMovies.filter((item) => item.type === "Series");

  return (
    <div className="min-h-screen bg-[#181A1C] text-grey-100 antialiased font-sans flex flex-col pt-1">
      {!isAuthPage && <Navbar currentView={view} setView={setView} />}

      <main className="flex-grow">
        {/* LOGIN */}
        {view === "login" && <LoginPage setView={setView} />}

        {/* REGISTER */}
        {view === "register" && <RegisterPage setView={setView} />}

        {/* HOME */}
        {view === "home" && (
          <HomePage
            originalItems={originalItems}
            userAdded={userAdded}
            onAddToMyList={handleAddToMyList}
          />
        )}

        {/* SERIES */}
        {view === "series" && (
          <SeriesPage
            allSeries={allSeries}
            userSeries={[]}
            onAddToMyList={handleAddToMyList}
          />
        )}

        {/* FILM */}
        {view === "film" && (
          <FilmPage
            allFilms={allFilms}
            userFilms={[]}
            onAddToMyList={handleAddToMyList}
          />
        )}

        {/* DAFTAR SAYA */}
        {view === "daftar-saya" && (
          <DaftarSayaPage
            items={mediaItems}
            onRemoveFromMyList={handleRemoveFromMyList}
          />
        )}

        {/* DASHBOARD */}
        {view === "dashboard" && (
          <DashboardPage
            items={uniqueMovies}
            onAddItem={handleAddItem}
            onUpdateItem={handleUpdateItem}
            onDeleteItem={handleDeleteItem}
          />
        )}
      </main>

      {!isAuthPage && <Footer />}
    </div>
  );
}
