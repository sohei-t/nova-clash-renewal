// Google login. Who may change anything is decided by the database rules, not here.
import { initializeApp } from './lib/firebase-app.js';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from './lib/firebase-auth.js';
const C = window.GA, A = getAuth(initializeApp({ apiKey: C.key, authDomain: C.domain, projectId: C.project })); A.languageCode = 'ja';
const G = new GoogleAuthProvider(); G.setCustomParameters({ prompt: 'select_account' });
export const watch = f => onAuthStateChanged(A, u => f(!!u)), login = () => signInWithPopup(A, G), logout = () => signOut(A), token = () => A.currentUser ? A.currentUser.getIdToken() : null;
