import axios from "axios";

// ─────────────────────────────────────────────────────────
//  Axios instance — base config in one place
//  We use JSONPlaceholder as a free public REST API.
//  For roommate-specific data we combine it with our
//  local enrichment so the UI still looks correct.
// ─────────────────────────────────────────────────────────

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 8000,
  headers: { "Content-Type": "application/json" },
});

// ── Request interceptor (e.g. attach auth token later) ───
api.interceptors.request.use(
  (config) => {
    // You could attach a token here:
    // config.headers.Authorization = `Bearer ${token}`;
    console.log(`[API] ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response interceptor (global error handling) ─────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Something went wrong";
    console.error("[API Error]", message);
    return Promise.reject(new Error(message));
  }
);

// ─────────────────────────────────────────────────────────
//  Local enrichment data — merged onto API results so
//  roommate-specific fields (budget, lifestyle, etc.) exist
// ─────────────────────────────────────────────────────────
const LOCATIONS  = ["Kathmandu", "Pokhara", "Lalitpur", "Bhaktapur"];
const AREAS      = ["Baneshwor", "Lakeside", "Pulchowk", "Koteshwor", "Jawalakhel", "Suryabinayak"];
const LIFESTYLES = ["Student", "Working"];
const HABITS     = ["Early riser", "Night owl", "Flexible"];
const AVATARS    = ["👩", "👨", "👩‍💻", "👨‍🎓", "👩‍💼", "👨‍🎨", "👩‍⚕️", "👨‍🔬"];
const AVATAR_BGS = ["#FFE8D6", "#D6F0FF", "#D6FFE8", "#FFF0D6", "#F0D6FF", "#D6F5FF"];
const TAG_POOL   = [["Student", "Non-smoker"], ["Working", "Pet owner"], ["Clean", "Organized"], ["Foodie", "Friendly"], ["Creative", "Music lover"]];

// Deterministically enrich an API user object into a roommate profile
function enrichUser(user) {
  const i = user.id - 1;
  return {
    id:        user.id,
    name:      user.name,
    username:  user.username,
    email:     user.email,
    phone:     user.phone,
    website:   user.website,
    // Roommate-specific fields derived from user data
    age:       20 + (user.id % 8),
    gender:    user.id % 2 === 0 ? "Female" : "Male",
    location:  LOCATIONS[i % LOCATIONS.length],
    area:      AREAS[i % AREAS.length],
    budget:    3000 + (user.id * 500),
    lifestyle: LIFESTYLES[i % LIFESTYLES.length],
    habits:    HABITS[i % HABITS.length],
    smoking:   user.id % 4 === 0 ? "Yes" : "No",
    pets:      user.id % 3 === 0 ? "Yes" : "No",
    bio:       `Hi, I'm ${user.name.split(" ")[0]}. ${user.company?.catchPhrase || "Looking for a great roommate"}.`,
    tags:      TAG_POOL[i % TAG_POOL.length],
    avatar:    AVATARS[i % AVATARS.length],
    avatarBg:  AVATAR_BGS[i % AVATAR_BGS.length],
    verified:  user.id % 2 === 0,
    joined:    "Jan 2026",
  };
}

// ─────────────────────────────────────────────────────────
//  ROOMMATE API CALLS
// ─────────────────────────────────────────────────────────

// GET all roommates
export const getAllRoommates = async () => {
  const response = await api.get("/users");
  return response.data.map(enrichUser);
};

// GET single roommate by ID
export const getRoommateById = async (id) => {
  const response = await api.get(`/users/${id}`);
  return enrichUser(response.data);
};

// ─────────────────────────────────────────────────────────
//  AUTH API CALLS  (JSONPlaceholder /posts simulates this)
// ─────────────────────────────────────────────────────────

// POST login — simulates sending credentials to a server
export const loginUser = async (email, password) => {
  const response = await api.post("/posts", {
    title:  email,
    body:   password,
    userId: 1,
  });
  // Real API would return a token; we return a mock user
  return {
    id:    response.data.id,
    name:  email.split("@")[0],
    email: email,
    token: `mock-jwt-token-${response.data.id}`,
  };
};

// POST register — simulates creating a new user
export const registerUser = async (name, email, password) => {
  const response = await api.post("/posts", {
    title:  name,
    body:   `${email}:${password}`,
    userId: 1,
  });
  return {
    id:    response.data.id,
    name:  name,
    email: email,
    token: `mock-jwt-token-${response.data.id}`,
  };
};

// ─────────────────────────────────────────────────────────
//  PROFILE API CALLS
// ─────────────────────────────────────────────────────────

// POST create profile
export const createProfile = async (profileData) => {
  const response = await api.post("/posts", {
    title:  profileData.name,
    body:   JSON.stringify(profileData),
    userId: 1,
  });
  return { ...profileData, id: response.data.id };
};

// PUT update profile
export const updateProfile = async (id, profileData) => {
  const response = await api.put(`/posts/${id}`, {
    id,
    title:  profileData.name,
    body:   JSON.stringify(profileData),
    userId: 1,
  });
  return { ...profileData, id: response.data.id };
};

// ─────────────────────────────────────────────────────────
//  REQUEST API CALLS
// ─────────────────────────────────────────────────────────

// POST send a roommate request
export const sendRoommateRequest = async (fromUserId, toRoommateId) => {
  const response = await api.post("/posts", {
    title:  `Request from ${fromUserId} to ${toRoommateId}`,
    body:   "roommate-request",
    userId: fromUserId,
  });
  return { id: response.data.id, status: "pending" };
};

// DELETE cancel a request (simulated)
export const cancelRequest = async (requestId) => {
  const response = await api.delete(`/posts/${requestId}`);
  return response.status === 200;
};

// GET all posts (used for notifications/messages)
export const getNotifications = async (userId) => {
  const response = await api.get(`/posts?userId=${userId}`);
  return response.data.map((post) => ({
    id:   post.id,
    text: post.title,
    body: post.body,
    read: false,
    time: "Recently",
  }));
};

export default api;
