import { createContext, useContext, useState, useCallback, useEffect } from "react";
import { petsData as initialPetsData, usersData as initialUsersData, adoptionRequestsData as initialAdoptionRequestsData } from "../data/pets";

// ============================================================
// PetPal - Application Context
// ============================================================

const AppContext = createContext(null);

/**
 * AppProvider wraps the application and provides global state management.
 * Includes authentication, favorites, adoption requests, pet management,
 * and toast notification functionality.
 */
export function AppProvider({ children }) {
  // --- Core State ---
  const [selectedPetId, setSelectedPetId] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [adoptionRequests, setAdoptionRequests] = useState(initialAdoptionRequestsData);
  const [pets, setPets] = useState(initialPetsData);
  const [users, setUsers] = useState(initialUsersData);
  const [toast, setToast] = useState(null);

  // --- Toast Auto-Dismiss ---
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // --- Authentication ---

  /**
   * Log in a user by email and password.
   * - admin@petpal.com logs in as admin
   * - Other emails: finds matching user or creates a default user
   */
  const login = useCallback(
    (email, password) => {
      // Check for admin
      if (email === "admin@petpal.com") {
        const adminUser = users.find((u) => u.email === "admin@petpal.com");
        if (adminUser && adminUser.password === password) {
          setIsLoggedIn(true);
          setCurrentUser(adminUser);
          setFavorites(adminUser.favorites || []);
          showToastMessage("Welcome back, Admin!", "success");
          return { success: true, user: adminUser };
        } else {
          showToastMessage("Invalid admin credentials.", "error");
          return { success: false, message: "Invalid admin credentials." };
        }
      }

      // Check for existing user
      const existingUser = users.find((u) => u.email === email);
      if (existingUser) {
        if (existingUser.password === password) {
          setIsLoggedIn(true);
          setCurrentUser(existingUser);
          setFavorites(existingUser.favorites || []);
          showToastMessage(`Welcome back, ${existingUser.name}!`, "success");
          return { success: true, user: existingUser };
        } else {
          showToastMessage("Incorrect password.", "error");
          return { success: false, message: "Incorrect password." };
        }
      }

      // Create a new default user for unrecognized emails
      const newUser = {
        id: Date.now(),
        name: email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
        email: email,
        password: password,
        avatar: `https://i.pravatar.cc/150?u=${email}`,
        role: "user",
        joinedDate: new Date().toISOString().split("T")[0],
        favorites: [],
        phone: "",
        location: "",
        bio: "New PetPal member excited to find a furry friend!",
      };

      setUsers((prev) => [...prev, newUser]);
      setIsLoggedIn(true);
      setCurrentUser(newUser);
      setFavorites([]);
      showToastMessage(`Welcome to PetPal, ${newUser.name}!`, "success");
      return { success: true, user: newUser };
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [users]
  );

  /**
   * Log out the current user.
   */
  const logout = useCallback(() => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setFavorites([]);
    setSelectedPetId(null);
    showToastMessage("You've been logged out. See you soon!", "info");
  }, []);

  // --- Favorites ---

  /**
   * Toggle a pet in the current user's favorites list.
   */
  const toggleFavorite = useCallback(
    (petId) => {
      if (!isLoggedIn) {
        showToastMessage("Please log in to save favorites.", "warning");
        return;
      }

      setFavorites((prev) => {
        const isFavorited = prev.includes(petId);
        const updated = isFavorited ? prev.filter((id) => id !== petId) : [...prev, petId];

        // Also update the user's favorites in users array
        setUsers((prevUsers) =>
          prevUsers.map((u) => (u.id === currentUser.id ? { ...u, favorites: updated } : u))
        );
        setCurrentUser((prev) => (prev ? { ...prev, favorites: updated } : prev));

        const pet = pets.find((p) => p.id === petId);
        if (pet) {
          showToastMessage(
            isFavorited ? `Removed ${pet.name} from favorites.` : `Added ${pet.name} to favorites!`,
            isFavorited ? "info" : "success"
          );
        }

        return updated;
      });
    },
    [isLoggedIn, currentUser, pets]
  );

  // --- Adoption Requests ---

  /**
   * Submit a new adoption request for a pet.
   */
  const submitAdoptionRequest = useCallback(
    (petId, message, additionalInfo = {}) => {
      if (!isLoggedIn) {
        showToastMessage("Please log in to submit an adoption request.", "warning");
        return { success: false, message: "Not logged in" };
      }

      const pet = pets.find((p) => p.id === petId);
      if (!pet) {
        showToastMessage("Pet not found.", "error");
        return { success: false, message: "Pet not found" };
      }

      // Check if user already has a pending request for this pet
      const existingRequest = adoptionRequests.find(
        (r) => r.petId === petId && r.userId === currentUser.id && r.status === "pending"
      );
      if (existingRequest) {
        showToastMessage("You already have a pending request for this pet.", "warning");
        return { success: false, message: "Duplicate pending request" };
      }

      const newRequest = {
        id: Date.now(),
        petId,
        userId: currentUser.id,
        status: "pending",
        message,
        submittedDate: new Date().toISOString().split("T")[0],
        reviewedDate: null,
        reviewerNotes: "",
        applicantName: currentUser.name,
        applicantEmail: currentUser.email,
        applicantPhone: currentUser.phone || "",
        livingSituation: additionalInfo.livingSituation || "",
        experience: additionalInfo.experience || "",
      };

      setAdoptionRequests((prev) => [...prev, newRequest]);

      // Update pet status to Pending if it was Available
      setPets((prevPets) =>
        prevPets.map((p) => (p.id === petId && p.status === "Available" ? { ...p, status: "Pending" } : p))
      );

      showToastMessage(`Adoption request for ${pet.name} submitted successfully!`, "success");
      return { success: true, request: newRequest };
    },
    [isLoggedIn, currentUser, pets, adoptionRequests]
  );

  /**
   * Update the status of an adoption request (admin function).
   */
  const updateRequestStatus = useCallback(
    (requestId, newStatus, reviewerNotes = "") => {
      const request = adoptionRequests.find((r) => r.id === requestId);
      if (!request) {
        showToastMessage("Request not found.", "error");
        return { success: false };
      }

      const validStatuses = ["pending", "approved", "rejected", "completed"];
      if (!validStatuses.includes(newStatus)) {
        showToastMessage("Invalid status.", "error");
        return { success: false };
      }

      setAdoptionRequests((prev) =>
        prev.map((r) =>
          r.id === requestId
            ? {
                ...r,
                status: newStatus,
                reviewedDate: new Date().toISOString().split("T")[0],
                reviewerNotes: reviewerNotes || r.reviewerNotes,
              }
            : r
        )
      );

      // Update pet status based on adoption request status
      const petStatusMap = {
        approved: "Pending",
        completed: "Adopted",
        rejected: "Available",
        pending: "Pending",
      };

      setPets((prevPets) =>
        prevPets.map((p) =>
          p.id === request.petId ? { ...p, status: petStatusMap[newStatus] || p.status } : p
        )
      );

      const statusMessages = {
        approved: "Adoption request approved!",
        rejected: "Adoption request rejected.",
        completed: "Adoption completed! Congratulations!",
        pending: "Request status reset to pending.",
      };

      showToastMessage(statusMessages[newStatus], newStatus === "rejected" ? "error" : "success");
      return { success: true };
    },
    [adoptionRequests]
  );

  // --- Pet Management ---

  /**
   * Add a new pet to the system.
   */
  const addPet = useCallback(
    (petData) => {
      const newPet = {
        id: Date.now(),
        ...petData,
        owner: {
          name: currentUser?.name || "Unknown",
          avatar: currentUser?.avatar || "https://i.pravatar.cc/150?img=0",
          phone: currentUser?.phone || "",
          email: currentUser?.email || "",
          joinedDate: currentUser?.joinedDate || new Date().toISOString().split("T")[0],
        },
        submittedDate: new Date().toISOString().split("T")[0],
        status: "Available",
      };

      setPets((prev) => [newPet, ...prev]);
      showToastMessage(`${newPet.name} has been listed for adoption!`, "success");
      return { success: true, pet: newPet };
    },
    [currentUser]
  );

  /**
   * Delete a pet from the system.
   */
  const deletePet = useCallback(
    (petId) => {
      const pet = pets.find((p) => p.id === petId);
      if (!pet) {
        showToastMessage("Pet not found.", "error");
        return { success: false };
      }

      setPets((prev) => prev.filter((p) => p.id !== petId));

      // Also remove related adoption requests
      setAdoptionRequests((prev) => prev.filter((r) => r.petId !== petId));

      // Remove from favorites
      setFavorites((prev) => prev.filter((id) => id !== petId));

      showToastMessage(`${pet.name} has been removed.`, "info");
      return { success: true };
    },
    [pets]
  );

  // --- Toast Notifications ---

  /**
   * Show a toast notification.
   * @param {string} message - Toast message text
   * @param {"success"|"error"|"warning"|"info"} type - Toast type
   */
  const showToastMessage = useCallback((message, type = "info") => {
    setToast({
      id: Date.now(),
      message,
      type,
    });
  }, []);

  // Alias for external usage
  const showToast = showToastMessage;

  // --- Utility ---

  /**
   * Get a pet by its ID.
   */
  const getPetById = useCallback(
    (petId) => {
      return pets.find((p) => p.id === petId) || null;
    },
    [pets]
  );

  // --- Context Value ---
  const value = {
    // State
    selectedPetId,
    isLoggedIn,
    currentUser,
    favorites,
    adoptionRequests,
    pets,
    users,
    toast,

    // Setters
    setSelectedPetId,

    // Auth
    login,
    logout,

    // Favorites
    toggleFavorite,

    // Adoption
    submitAdoptionRequest,
    updateRequestStatus,

    // Pet Management
    addPet,
    deletePet,

    // Toast
    showToast,
    showToastMessage,

    // Utility
    getPetById,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

/**
 * Custom hook to access the AppContext.
 * Must be used within an AppProvider.
 */
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}

export default AppContext;
