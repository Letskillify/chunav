import React, { useEffect, useState } from "react";
import {
  getIdTokenResult,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { FiAlertTriangle, FiLock, FiLogOut, FiRefreshCw, FiShield } from "react-icons/fi";
import { getFirebaseAuth } from "../Firebase";
import SEO from "../Component/SEO";

const AUTH_ERROR_MESSAGES = {
  "auth/invalid-email": "कृपया सही ईमेल पता दर्ज करें।",
  "auth/user-disabled": "यह एडमिन खाता निष्क्रिय कर दिया गया है।",
  "auth/user-not-found": "ईमेल या पासवर्ड गलत है।",
  "auth/wrong-password": "ईमेल या पासवर्ड गलत है।",
  "auth/invalid-credential": "ईमेल या पासवर्ड गलत है।",
  "auth/too-many-requests": "बहुत अधिक असफल प्रयास। कृपया थोड़ी देर बाद पुनः प्रयास करें।",
  "auth/network-request-failed": "नेटवर्क त्रुटि। कृपया इंटरनेट कनेक्शन जांचें।",
};

/**
 * Protects /admin behind Firebase Authentication AND `admin: true` custom claim verification.
 */
const AdminAuthGate = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [checkingClaims, setCheckingClaims] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [authError, setAuthError] = useState("");

  const verifyAdminClaim = async (firebaseUser, forceRefresh = false) => {
    if (!firebaseUser) {
      setIsAdmin(false);
      return false;
    }
    setCheckingClaims(true);
    try {
      const tokenResult = await getIdTokenResult(firebaseUser, forceRefresh);
      const hasAdminClaim = tokenResult?.claims?.admin === true;
      setIsAdmin(hasAdminClaim);
      return hasAdminClaim;
    } catch {
      setIsAdmin(false);
      return false;
    } finally {
      setCheckingClaims(false);
    }
  };

  useEffect(() => {
    let unsub = () => {};
    let active = true;

    getFirebaseAuth().then((auth) => {
      if (!active) return;
      unsub = onAuthStateChanged(auth, async (currentUser) => {
        setUser(currentUser);
        if (currentUser) {
          await verifyAdminClaim(currentUser, false);
        } else {
          setIsAdmin(false);
        }
        setCheckingAuth(false);
      });
    });

    return () => {
      active = false;
      unsub();
    };
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError("");
    setSubmitting(true);
    try {
      const auth = await getFirebaseAuth();
      const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
      await verifyAdminClaim(credential.user, true);
      setPassword("");
    } catch (err) {
      setAuthError(AUTH_ERROR_MESSAGES[err.code] || "लॉगिन असफल रहा। कृपया पुनः प्रयास करें।");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    const auth = await getFirebaseAuth();
    await signOut(auth);
    setUser(null);
    setIsAdmin(false);
    setEmail("");
    setPassword("");
  };

  if (checkingAuth || checkingClaims) {
    return (
      <div className="min-h-screen bg-[#F4F6F9] flex flex-col items-center justify-center p-6">
        <div className="w-12 h-12 rounded-full border-4 border-[#0A2D62]/20 border-t-[#FF5A00] animate-spin mb-4" />
        <p className="text-sm font-extrabold text-[#0A2D62]">
          एडमिन प्रमाणीकरण की जांच हो रही है...
        </p>
      </div>
    );
  }

  // Unauthenticated Login View
  if (!user) {
    return (
      <>
        <SEO noindex={true} title="एडमिन लॉगिन | चुनाव प्रचार सामग्री" description="सुरक्षित एडमिन लॉगिन" />
        <div className="min-h-screen bg-gradient-to-br from-[#F4F6F9] via-[#FFFDF9] to-orange-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
            <div className="flex flex-col items-center text-center mb-6">
              <div className="w-14 h-14 rounded-2xl bg-[#0A2D62] text-white flex items-center justify-center shadow-md mb-4">
                <FiLock size={24} className="text-[#FF5A00]" />
              </div>
              <h1 className="text-2xl font-black text-[#0A2D62]">एडमिन पैनल लॉगिन</h1>
              <p className="text-xs sm:text-sm text-gray-500 font-medium mt-1">
                प्रवेश के लिए अधिकृत एडमिन ईमेल और पासवर्ड दर्ज करें
              </p>
            </div>

            {authError && (
              <div className="mb-4 bg-red-50 border border-red-200 text-red-700 rounded-xl p-3 text-xs font-bold flex items-center gap-2">
                <FiAlertTriangle className="shrink-0" size={16} />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-black text-[#0A2D62] mb-1.5">
                  एडमिन ईमेल (Email)
                </label>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@chunavpracharsamagri.com"
                  className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00] focus:bg-white transition"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-[#0A2D62] mb-1.5">
                  पासवर्ड (Password)
                </label>
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00] focus:bg-white transition"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#0A2D62] hover:bg-[#FF5A00] text-white font-black text-sm py-3.5 rounded-xl shadow-md transition-colors cursor-pointer disabled:opacity-60"
              >
                {submitting ? "लॉगिन हो रहा है..." : "सुरक्षित लॉगिन करें"}
              </button>
            </form>
          </div>
        </div>
      </>
    );
  }

  // Authenticated but missing `admin: true` custom claim
  if (!isAdmin) {
    return (
      <>
        <SEO noindex={true} title="अनधिकृत एक्सेस | एडमिन पैनल" description="एडमिन अनुमति आवश्यक" />
        <div className="min-h-screen bg-[#F4F6F9] flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl border border-amber-200 p-8 text-center">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto mb-4">
              <FiShield size={26} />
            </div>
            <h2 className="text-xl font-black text-[#0A2D62] mb-2">
              एडमिन अनुमति (Admin Claim) आवश्यक है
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
              आप लॉगिन हैं, लेकिन इस खाते के पास <code>admin: true</code> कस्टम क्लेम नहीं है। सुरक्षा कारणों से एडमिन पैनल केवल अधिकृत एडमिन खाते के लिए ही खुलता है।
            </p>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 text-left text-xs font-mono text-gray-700 mb-6 space-y-1 break-all">
              <div><strong>Email:</strong> {user.email}</div>
              <div><strong>UID:</strong> {user.uid}</div>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => verifyAdminClaim(user, true)}
                className="flex items-center gap-2 bg-[#0A2D62] hover:bg-[#164082] text-white font-bold text-xs px-5 py-2.5 rounded-xl transition cursor-pointer"
              >
                <FiRefreshCw size={14} />
                <span>क्लेम पुनः जांचें</span>
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs px-5 py-2.5 rounded-xl transition cursor-pointer"
              >
                <FiLogOut size={14} />
                <span>लॉग आउट करें</span>
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return typeof children === "function"
    ? children({ user, onLogout: handleLogout })
    : React.cloneElement(children, { user, onLogout: handleLogout });
};

export default AdminAuthGate;
