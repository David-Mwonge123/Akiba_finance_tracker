import { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db, googleProvider } from "../firebase.js";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load real name from Firestore
  const loadUserProfile = async (firebaseUser) => {
    if (!firebaseUser) {
      setUser(null);
      return null;
    }
    try {
      const ref = doc(db, "users", firebaseUser.uid);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const data = snap.data();
        const fullUser = {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: data.displayName || firebaseUser.displayName || "",
          phoneNumber: data.phoneNumber || "",
          ...data,
        };
        setUser(fullUser);
        return fullUser;
      } else {
        const profile = {
          displayName: firebaseUser.displayName || "",
          email: firebaseUser.email,
          createdAt: new Date().toISOString(),
        };
        await setDoc(ref, profile);
        setUser({ uid: firebaseUser.uid, ...profile });
        return { uid: firebaseUser.uid, ...profile };
      }
    } catch (e) {
      console.error("loadUserProfile error:", e);
      setUser({
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        displayName: firebaseUser.displayName || "",
      });
      return null;
    }
  };

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        await loadUserProfile(currentUser);
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  // SIGNUP - with NAME
  const signup = async (email, password, displayName) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    const cleanName = (displayName || "").trim();
    if (cleanName) {
      await updateProfile(cred.user, { displayName: cleanName });
    }
    await setDoc(doc(db, "users", cred.user.uid), {
      displayName: cleanName,
      email: email,
      createdAt: new Date().toISOString(),
    });
    const fullUser = { uid: cred.user.uid, email, displayName: cleanName };
    setUser(fullUser);
    return fullUser;
  };

  // LOGIN - with EMAIL
  const login = async (email, password) => {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    await loadUserProfile(cred.user);
    return cred.user;
  };

  // LOGIN - with GOOGLE
  const loginWithGoogle = async () => {
    const cred = await signInWithPopup(auth, googleProvider);
    await loadUserProfile(cred.user);
    return cred.user;
  };

  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };


  const updateDisplayName = async (newName) => {
    if (!auth.currentUser) return;
    const cleanName = newName.trim();
    await updateProfile(auth.currentUser, { displayName: cleanName });
    await setDoc(
      doc(db, "users", auth.currentUser.uid),
      { displayName: cleanName },
      { merge: true },
    );
    setUser((u) => ({ ...u, displayName: cleanName }));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        logout,
        loading,
        signup,
        login,
        loginWithGoogle,
        updateDisplayName,
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
};
