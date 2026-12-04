import React, { useEffect, useState, useId } from "react";

import api from "../services/api";

import AvatarCropper from "../components/profile/AvatarCropper";

import { formatCreatedAt } from "../utils/date";
import { getApiErrorMessage } from "../utils/apiError";


// ==================================================
// CONSTANTS
// ==================================================

const PRESET_AVATARS = [
  "https://api.dicebear.com/7.x/bottts/svg?seed=Felix",
  "https://api.dicebear.com/7.x/bottts/svg?seed=Aneka",
  "https://api.dicebear.com/7.x/bottts/svg?seed=Shadow",
  "https://api.dicebear.com/7.x/bottts/svg?seed=Midnight",
];

const MAX_FILE_SIZE_MB = 5;


// ==================================================
// PROFILE PAGE
// ==================================================

const ProfilePage = () => {

  // ==================================================
  // GENERAL
  // ==================================================

  const fileInputId = useId();

  const [profile, setProfile] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");
  const [loadAttempt, setLoadAttempt] = useState(0);


  // ==================================================
  // AVATAR EDITING
  // ==================================================

  const [isEditingAvatar, setIsEditingAvatar] =
    useState(false);

  const [selectedAvatar, setSelectedAvatar] =
    useState("");

  const [avatarPreview, setAvatarPreview] =
    useState("");

  const [updatingAvatar, setUpdatingAvatar] =
    useState(false);

  const [updateError, setUpdateError] =
    useState("");


  // ==================================================
  // AVATAR CROPPING
  // ==================================================

  const [isCropping, setIsCropping] =
    useState(false);

  const [cropImage, setCropImage] =
    useState("");


  // ==================================================
  // GET PROFILE
  // ==================================================

  useEffect(() => {
    let isActive = true;

    const getProfile = async () => {

      try {

        const response =
          await api.get("/user/getProfile");

        const userData =
          response.data?.user;


        // Store profile
        if (!isActive) return;
        setProfile(userData);


        // Set current avatar
        const currentAvatar =
          userData?.avatar ||
          PRESET_AVATARS[0];


        setSelectedAvatar(currentAvatar);

        setAvatarPreview(currentAvatar);


      } catch (err) {
        if (isActive) {
          setError(getApiErrorMessage(err, "We couldn't load your profile. Please try again."));
        }


      } finally {

        if (isActive) setLoading(false);

      }
    };


    void getProfile();
    return () => { isActive = false; };

  }, [loadAttempt]);


  // ==================================================
  // CLEANUP AVATAR PREVIEW
  // ==================================================

  useEffect(() => {

    return () => {

      if (
        avatarPreview?.startsWith("blob:")
      ) {

        URL.revokeObjectURL(
          avatarPreview
        );

      }

    };

  }, [avatarPreview]);


  // ==================================================
  // SELECT PRESET AVATAR
  // ==================================================

  const handleAvatarSelect = (avatarUrl) => {

    setUpdateError("");

    setSelectedAvatar(avatarUrl);

    setAvatarPreview(avatarUrl);

  };


  // ==================================================
  // UPLOAD IMAGE
  // ==================================================

  const handleFileUpload = (e) => {

    const file =
      e.target.files?.[0];


    if (!file) {
      return;
    }


    // Validate file type
    if (!file.type.startsWith("image/")) {

      setUpdateError(
        "Please upload a valid image file."
      );

      e.target.value = "";

      return;
    }


    // Validate file size
    if (
      file.size >
      MAX_FILE_SIZE_MB * 1024 * 1024
    ) {

      setUpdateError(
        `File size must be under ${MAX_FILE_SIZE_MB}MB.`
      );

      e.target.value = "";

      return;
    }


    setUpdateError("");


    // Create temporary image URL
    const imageUrl =
      URL.createObjectURL(file);


    // Open cropper
    setCropImage(imageUrl);

    setIsCropping(true);


    // Allow same file to be selected again
    e.target.value = "";

  };


  // ==================================================
  // CROP COMPLETED
  // ==================================================

  const handleCropComplete = (
    croppedFile
  ) => {

    // Create preview of cropped image
    const croppedPreview =
      URL.createObjectURL(
        croppedFile
      );


    // Store cropped file
    setSelectedAvatar(
      croppedFile
    );


    // Show cropped preview
    setAvatarPreview(
      croppedPreview
    );


    // Close cropper
    setIsCropping(false);


    // Cleanup original image
    if (cropImage) {

      URL.revokeObjectURL(
        cropImage
      );

    }


    setCropImage("");

  };


  // ==================================================
  // CANCEL CROPPING
  // ==================================================

  const handleCropCancel = () => {

    if (cropImage) {

      URL.revokeObjectURL(
        cropImage
      );

    }


    setCropImage("");

    setIsCropping(false);

  };


  // ==================================================
  // SAVE AVATAR
  // ==================================================

  const handleSaveAvatar = async () => {

    try {

      setUpdatingAvatar(true);

      setUpdateError("");


      let response;


      // ----------------------------------------------
      // CUSTOM CROPPED IMAGE
      // ----------------------------------------------

      if (
        selectedAvatar instanceof File
      ) {

        const formData =
          new FormData();


        formData.append(
          "avatar",
          selectedAvatar
        );


        response =
          await api.put(
            "/user/updateAvatar",
            formData,
            {
              headers: {
                "Content-Type":
                  "multipart/form-data",
              },
            }
          );

      }


      // ----------------------------------------------
      // PRESET AVATAR
      // ----------------------------------------------

      else {

        response =
          await api.put(
            "/user/updateAvatar",
            {
              avatar:
                selectedAvatar,
            }
          );

      }


      // ----------------------------------------------
      // UPDATE PROFILE STATE
      // ----------------------------------------------

      const updatedUser =
        response.data?.user || {
          ...profile,
          avatar:
            avatarPreview,
        };


      setProfile(
        updatedUser
      );


      // Close avatar editor
      setIsEditingAvatar(
        false
      );


    } catch (err) {

      console.error(
        "Avatar update error:",
        err
      );


      setUpdateError(getApiErrorMessage(err, "Failed to update your profile picture. Please try again."));


    } finally {

      setUpdatingAvatar(false);

    }

  };


  // ==================================================
  // CANCEL AVATAR EDITING
  // ==================================================

  const handleCancelEdit = () => {

    setIsEditingAvatar(false);

    setUpdateError("");


    const currentAvatar =
      profile?.avatar ||
      PRESET_AVATARS[0];


    setSelectedAvatar(
      currentAvatar
    );

    setAvatarPreview(
      currentAvatar
    );

  };


  // ==================================================
  // LOGOUT
  // ==================================================

  const handleLogout = async () => {

    try {

      await api.post(
        "/auth/logout"
      );

    } catch (err) {

      console.error(
        "Logout error:",
        err
      );

    } finally {

      window.location.replace(
        "/login"
      );

    }

  };


  // ==================================================
  // LOADING STATE
  // ==================================================

  if (loading) {

    return (
      <div className="flex min-h-[50vh] items-center justify-center bg-[#f5f8f6] p-6">
        <div className="flex items-center gap-3 text-sm font-medium text-slate-600" role="status" aria-live="polite">
          <span aria-hidden="true" className="h-5 w-5 animate-spin rounded-full border-2 border-slate-200 border-t-emerald-700" />
          <span>Loading your profile...</span>
        </div>

      </div>
    );

  }


  // ==================================================
  // ERROR STATE
  // ==================================================

  if (error) {

    return (
      <div className="flex min-h-[50vh] items-center justify-center bg-[#f5f8f6] p-6">
        <section className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-7 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-rose-50 font-bold text-rose-700" aria-hidden="true">!</div>
          <h1 className="text-lg font-semibold text-slate-900">Profile unavailable</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600" role="alert">{error}</p>
          <button type="button" onClick={() => { setError(""); setLoading(true); setLoadAttempt((value) => value + 1); }} className="mt-5 rounded-lg bg-emerald-800 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700">Try again</button>
        </section>

      </div>
    );

  }


  // ==================================================
  // UI
  // ==================================================

  return (
    <>

      {/* ==================================================
          IMAGE CROPPER
      ================================================== */}

      {isCropping && (

        <AvatarCropper
          image={cropImage}
          onCancel={
            handleCropCancel
          }
          onCropComplete={
            handleCropComplete
          }
        />

      )}


      {/* ==================================================
          PROFILE PAGE
      ================================================== */}

      <div className="max-w-2xl mx-auto px-4 py-12">

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">


          {/* ==================================================
              PROFILE HEADER
          ================================================== */}

          <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-6 border-b border-gray-100">


            {/* Avatar */}
            <div className="relative group shrink-0">

              <img
                src={
                  isEditingAvatar
                    ? avatarPreview
                    : profile?.avatar ||
                      PRESET_AVATARS[0]
                }
                alt="Avatar"
                className="h-20 w-20 rounded-full border-2 border-emerald-100 object-cover shadow-sm"
              />


              {/* Edit Avatar Button */}
              {!isEditingAvatar && (

                <button
                  type="button"
                  onClick={() =>
                    setIsEditingAvatar(
                      true
                    )
                  }
                  className="absolute bottom-0 right-0 rounded-full bg-emerald-800 p-1.5 text-white shadow-md transition-colors hover:bg-emerald-700"
                  title="Change Avatar"
                >

                  <svg
                    aria-hidden="true"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >

                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                    />

                  </svg>

                </button>

              )}

            </div>


            {/* User Information */}
            <div>

              <h1 className="text-2xl font-bold text-gray-900">

                {profile?.name ||
                  profile?.username ||
                  "User"}

              </h1>


              <p className="text-gray-500 text-sm mt-0.5">

                {profile?.email ||
                  "No email provided"}

              </p>

            </div>

          </div>


          {/* ==================================================
              AVATAR EDIT PANEL
          ================================================== */}

          {isEditingAvatar && (

            <div className="my-6 space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-5">


              {/* Header */}
              <div className="flex items-center justify-between">

                <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Choose New Avatar
                </span>


                <span className="text-xs text-slate-400">
                  Presets or upload custom
                </span>

              </div>


              {/* Error */}
              {updateError && (

                <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 p-2.5 text-xs font-medium text-rose-800">

                  {updateError}

                </p>

              )}


              {/* Preset Avatars + Upload */}
              <div className="flex items-center gap-3 overflow-x-auto py-1">

                {PRESET_AVATARS.map(
                  (preset, index) => (

                    <button
                      key={index}
                      type="button"
                      onClick={() =>
                        handleAvatarSelect(
                          preset
                        )
                      }
                      className={`h-11 w-11 rounded-full p-0.5 border-2 transition-all duration-200 focus:outline-none shrink-0 ${
                        selectedAvatar ===
                        preset
                          ? "scale-105 border-emerald-700 ring-2 ring-emerald-700/20"
                          : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >

                      <img
                        src={preset}
                        alt={`Preset ${
                          index + 1
                        }`}
                        className="h-full w-full rounded-full bg-slate-200"
                      />

                    </button>

                  )
                )}


                {/* Upload Button */}
                <label
                  htmlFor={fileInputId}
                  aria-label="Upload a custom profile picture"
                  className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-dashed border-emerald-300 bg-white text-emerald-800 transition-colors hover:border-emerald-700 hover:bg-emerald-50"
                  title="Upload custom image"
                >

                  <svg
                    aria-hidden="true"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >

                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4v16m8-8H4"
                    />

                  </svg>


                  <input
                    id={fileInputId}
                    type="file"
                    accept="image/*"
                    onChange={
                      handleFileUpload
                    }
                    className="sr-only"
                  />

                </label>

              </div>


              {/* Helper */}
              <p className="text-xs text-slate-400">

                Custom images are cropped to a square
                before uploading.

              </p>


              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-2">

                <button
                  type="button"
                  onClick={
                    handleCancelEdit
                  }
                  disabled={
                    updatingAvatar
                  }
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>


                <button
                  type="button"
                  onClick={
                    handleSaveAvatar
                  }
                  disabled={
                    updatingAvatar ||
                    isCropping
                  }
                  className="flex items-center gap-1.5 rounded-lg bg-emerald-800 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 disabled:opacity-50"
                >

                  {updatingAvatar
                    ? "Saving..."
                    : "Save Avatar"}

                </button>

              </div>

            </div>

          )}


          {/* ==================================================
              ACCOUNT DETAILS
          ================================================== */}

          <div className="py-6 space-y-4">

            <h3 className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
              Account Details
            </h3>


            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">


              {/* Full Name */}
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">

                <span className="block text-xs font-medium text-gray-400">
                  Full Name
                </span>


                <span className="block text-sm font-semibold text-gray-800 mt-1">

                  {profile?.name ||
                    "Not specified"}

                </span>

              </div>


              {/* Email */}
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">

                <span className="block text-xs font-medium text-gray-400">
                  Email Address
                </span>


                <span className="block text-sm font-semibold text-gray-800 mt-1">

                  {profile?.email ||
                    "Not specified"}

                </span>

              </div>


              {/* Username */}
              {profile?.username && (

                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">

                  <span className="block text-xs font-medium text-gray-400">
                    Username
                  </span>


                  <span className="block text-sm font-semibold text-gray-800 mt-1">

                    {profile.username}

                  </span>

                </div>

              )}


              {/* Role */}
              {profile?.role && (

                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">

                  <span className="block text-xs font-medium text-gray-400">
                    Role
                  </span>


                  <span className="block text-sm font-semibold text-gray-800 mt-1 capitalize">

                    {profile.role}

                  </span>

                </div>

              )}

            </div>

          </div>


          {/* ==================================================
              FOOTER
          ================================================== */}

          <div className="pt-6 mt-2 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">


            {/* Account Created */}
            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">

                <svg
                  aria-hidden="true"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >

                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M8 7V3m8 4V3m-9 8h10M5 5h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z"
                  />

                </svg>

              </div>


              <div>

                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                  Account Created
                </p>


                <p className="mt-0.5 text-sm font-semibold text-gray-800">

                  {formatCreatedAt(
                    profile?.createdAt
                  )}

                </p>

              </div>

            </div>


            {/* Logout */}
            <button
              onClick={
                handleLogout
              }
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-red-50 text-sm font-semibold text-red-600 border border-red-100 hover:bg-red-100 hover:border-red-200 active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500/20"
            >

              <svg
                aria-hidden="true"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >

                <path
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3"
                />

              </svg>


              Logout

            </button>

          </div>

        </div>

      </div>

    </>
  );
};


export default ProfilePage;
