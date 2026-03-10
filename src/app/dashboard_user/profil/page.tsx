"use client";

import Head from "next/head";
import Image from "next/image";
import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import { BellIcon, HeartIcon, UserCircleIcon } from "lucide-react";
import { auth, db } from '../../../../services/auth/auth';
import { doc, getDoc, updateDoc } from "firebase/firestore";

const LocationIcon = ({ className = "h-5 w-5 text-gray-500" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
    </svg>
);

const InstagramIcon = () => (
    <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"></path><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect></svg>
);

const LinkedInIcon = () => (
    <svg className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
);

const FacebookIcon = () => (
    <svg className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"></path></svg>
);

export default function EditProfilePage() {
    const router = useRouter();

    const handleLikeClick = () => router.push("/dashboard/favorites");
    const handleNotificationClick = () => router.push("/dashboard/notifications");
    const handleProfileClick = () => router.push("/dashboard/profile");

    const [currentUserProfile, setCurrentUserProfile] = useState({ username: "", domisili: "" });

    const existingUsernames = useMemo(() => new Set(["johndoe", "admin", "testuser"]), []);

    const [usernameError, setUsernameError] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    const [formData, setFormData] = useState({
        username: "",
        dob: "",
        domisili: "",
        aboutMe: "",
        social: { instagram: "", linkedin: "", facebook: "" },
    });

    useEffect(() => {
        const fetchUserData = async () => {
            const user = auth.currentUser;
            if (!user) return;

            const uid = user.uid;
            const docRef = doc(db, "user", uid);
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                const data = docSnap.data();
                setFormData({
                    username: data.nama || "",
                    dob: data.dob || "",
                    domisili: data.domisili || "",
                    aboutMe: data.aboutMe || "",
                    social: data.social || { instagram: "", linkedin: "", facebook: "" },
                });
                setCurrentUserProfile({ username: data.nama || "Unknown", domisili: data.domisili || "Unknown" });
            }
        };

        fetchUserData();
    }, []);

    useEffect(() => {
        const currentUsername = formData.username.toLowerCase();
        const originalUsername = currentUserProfile.username.toLowerCase();
        if (!currentUsername || currentUsername === originalUsername) {
            setUsernameError("");
            return;
        }

        const handler = setTimeout(() => {
            if (currentUsername.length > 3) {
                setUsernameError(existingUsernames.has(currentUsername) ? "This username is already in use" : "");
            } else {
                setUsernameError("Username minimal 4 karakter");
            }
        }, 500);

        return () => clearTimeout(handler);
    }, [formData.username, currentUserProfile.username, existingUsernames]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSocialChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, social: { ...prev.social, [name]: value } }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (usernameError) return;
        setIsSaving(true);

        try {
            const user = auth.currentUser;
            if (!user) throw new Error("User not logged in");

            const uid = user.uid;
            const docRef = doc(db, "user", uid);

            await updateDoc(docRef, {
                nama: formData.username,
                dob: formData.dob,
                domisili: formData.domisili,
                aboutMe: formData.aboutMe,
                social: formData.social,
            });

            router.push("/dashboard_user");
        } catch (error) {
            console.error("Error updating profile:", error);
        } finally {
            setIsSaving(false);
        }
    };

    const inputStyle = "w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 transition-colors";

    return (
        <>
            <Head>
                <title>Edit Profile - Sinar</title>
            </Head>
            <div className="bg-gray-50 min-h-screen font-sans relative overflow-x-hidden">
                {/* Decorative Circles (Lokasi sudah benar) */}
                <div className="pointer-events-none absolute -left-[250px] top-[300px] z-0">
                    <div className="w-[350px] h-[350px] rounded-full border-[24px] border-[#687C94]/80" />
                    <div className="absolute top-[150px] left-[100px] w-[280px] h-[280px] rounded-full border-[20px] border-[#687C94]/60" />
                </div>
                <div className="pointer-events-none absolute -right-[200px] top-[70px] z-0">
                    <div className="w-[350px] h-[350px] rounded-full border-[24px] border-[#687C94]/80" />
                    <div className="absolute top-[150px] left-[10px] w-[280px] h-[280px] rounded-full border-[20px] border-[#687C94]/60" />
                </div>
                <div className="pointer-events-none absolute -right-[180px] bottom-[100px] z-0">
                    <div className="w-[350px] h-[350px] rounded-full border-[24px] border-[#687C94]/80" />
                    <div className="absolute top-[150px] left-[10px] w-[280px] h-[280px] rounded-full border-[20px] border-[#687C94]/60" />
                </div>

                <header className="bg-white shadow px-6 py-4 flex justify-between items-center sticky top-0 z-20">
                    <div className="flex items-center space-x-4">
                        <Image
                            src="/logo.png"
                            alt="Logo Sinar"
                            width={66}
                            height={56}
                        />
                        <div className="border-l h-6 border-gray-300" />
                        <span className="text-gray-600 text-base">Profile</span>
                    </div>
                    <div className="flex items-center space-x-6">
                        <div className="flex items-center bg-white border rounded-full shadow px-4 py-1">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5 text-gray-400 mr-2"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1010.5 18.5a7.5 7.5 0 006.15-1.85z"
                                />
                            </svg>
                            <input
                                type="text"
                                placeholder="Search..."
                                className="outline-none border-none text-sm w-32 bg-transparent"
                            />
                            <div className="border-l h-5 mx-2 border-gray-300" />
                            <select className="text-sm bg-transparent outline-none">
                                <option>Creator</option>
                            </select>
                        </div>
                        <div className="flex items-center space-x-4 text-gray-600 text-xl">
                            <button onClick={handleLikeClick}>
                                <HeartIcon
                                    className="h-5 w-5 text-gray-700"
                                />
                            </button>
                            <button onClick={handleNotificationClick}>
                                <BellIcon
                                    className="h-5 w-5 text-gray-700"
                                />
                            </button>
                            <button onClick={handleProfileClick}>
                                <UserCircleIcon
                                    className="h-5 w-5 text-gray-700"
                                />
                            </button>
                        </div>
                    </div>
                </header>

                <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
                    <form onSubmit={handleSubmit}>
                        <div className="flex items-center w-full mb-4">
                            <div className="flex-shrink-0">
                                <Image
                                    src="/gambar/image (1).png"
                                    alt="Profile Picture"
                                    width={80}
                                    height={80}
                                    className="rounded-full object-cover"
                                />
                            </div>
                            <div className="ml-5">
                                <h2 className="text-3xl font-bold text-gray-800">
                                    {currentUserProfile.username}
                                </h2>
                                <div className="flex items-center gap-1 mt-1">
                                    <LocationIcon className="w-4 h-4 text-gray-500" />
                                    <p className="text-gray-600">{currentUserProfile.domisili}</p>
                                </div>
                            </div>
                        </div>
                        <div className="mb-4">
                            <button
                                type="button"
                                className="text-sm text-blue-600 hover:underline"
                            >
                                Update your profile photo
                            </button>
                        </div>

                        <hr className="my-8" />

                        <div className="space-y-6">
                            <div>
                                <label
                                    htmlFor="username"
                                    className="block text-sm font-medium text-gray-700 mb-1"
                                >
                                    Username
                                </label>
                                <input
                                    type="text"
                                    id="username"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    placeholder="Masukkan username baru..."
                                    className={`${inputStyle} ${usernameError
                                            ? "border-red-500 focus:ring-red-500"
                                            : "border-gray-300 focus:ring-blue-500"
                                        }`}
                                />
                                {usernameError && (
                                    <p className="mt-1 text-sm text-red-600">*{usernameError}</p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="dob"
                                    className="block text-sm font-medium text-gray-700 mb-1"
                                >
                                    Tanggal Lahir
                                </label>
                                <input
                                    type="date"
                                    id="dob"
                                    name="dob"
                                    value={formData.dob}
                                    onChange={handleChange}
                                    className={`${inputStyle} md:w-1/3 border-gray-300 focus:ring-blue-500`}
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="domisili"
                                    className="block text-sm font-medium text-gray-700 mb-1"
                                >
                                    Domisili
                                </label>
                                <input
                                    type="text"
                                    id="domisili"
                                    name="domisili"
                                    value={formData.domisili}
                                    onChange={handleChange}
                                    className={`${inputStyle} border-gray-300 focus:ring-blue-500`}
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="aboutMe"
                                    className="block text-sm font-medium text-gray-700 mb-1"
                                >
                                    About Me
                                </label>
                                <textarea
                                    id="aboutMe"
                                    name="aboutMe"
                                    value={formData.aboutMe}
                                    onChange={handleChange}
                                    rows={5}
                                    className={`${inputStyle} border-gray-300 focus:ring-blue-500`}
                                ></textarea>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Social Media
                                </label>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <InstagramIcon />
                                        <input
                                            type="text"
                                            name="instagram"
                                            placeholder="Masukkan link instagram..."
                                            value={formData.social.instagram}
                                            onChange={handleSocialChange}
                                            className={`${inputStyle} md:w-1/2 border-gray-300 focus:ring-blue-500`}
                                        />
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <LinkedInIcon />
                                        <input
                                            type="text"
                                            name="linkedin"
                                            placeholder="Masukkan link linkedin..."
                                            value={formData.social.linkedin}
                                            onChange={handleSocialChange}
                                            className={`${inputStyle} md:w-1/2 border-gray-300 focus:ring-blue-500`}
                                        />
                                    </div>
                                    <div className="flex justify-between items-center gap-6 pt-2">
                                        <div className="flex items-center gap-3 md:w-1/2">
                                            <FacebookIcon />
                                            <input
                                                type="text"
                                                name="facebook"
                                                placeholder="Masukkan link facebook..."
                                                value={formData.social.facebook}
                                                onChange={handleSocialChange}
                                                className={`${inputStyle} border-gray-300 focus:ring-blue-500`}
                                            />
                                        </div>
                                        <div className="flex items-center gap-4 flex-shrink-0">
                                            <button
                                                type="submit"
                                                className="px-6 py-2 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 transition-colors"
                                            >
                                                Save
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => router.back()}
                                                className="px-6 py-2 bg-red-600 text-white font-semibold rounded-md hover:bg-red-700 transition-colors"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </form>
                </main>
            </div>
        </>
    );
}