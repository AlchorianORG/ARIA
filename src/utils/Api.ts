
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;


export const PASSWORD_REGEX  = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/

export const SIGN_UP_API = `${API_BASE_URL}/aria/auth`;
export const LOGIN_API = `${API_BASE_URL}/aria/auth/login`;
export const VERIFY_EMAIL_API = `${API_BASE_URL}/aria/auth/verify-email`;
export const GOOGLE_LOGIN_API = `${API_BASE_URL}/aria/auth/google-login`;
export const LOGOUT_API = `${API_BASE_URL}/aria/auth/logout`;

// =====================
// USER ROUTES
// =====================
export const USERS_API = `${API_BASE_URL}/aria/user`;           // GET all users
export const ME_API = `${API_BASE_URL}/aria/user/me`;           // GET current logged-in user
export const GET_USER_BY_ID_API = (id: string) => `${API_BASE_URL}/aria/user/${id}`; 

// PATCH routes for updating user details
export const UPDATE_ABOUT_API = (id: string) => `${API_BASE_URL}/aria/user/about/${id}`;
export const UPDATE_SKILLS_API = (id: string) => `${API_BASE_URL}/aria/user/skills/${id}`;
export const UPDATE_EDUCATION_API = (id: string) => `${API_BASE_URL}/aria/user/education/${id}`;
export const UPDATE_PROJECTS_API = (id: string) => `${API_BASE_URL}/aria/user/projects/${id}`;
export const UPDATE_WORK_EXPERIENCE_API = (id: string) => `${API_BASE_URL}/aria/user/work-experience/${id}`;
export const UPDATE_ACHIEVEMENTS_API = (id: string) => `${API_BASE_URL}/aria/user/achievements/${id}`;
export const UPDATE_SOCIAL_LINKS_API = (id: string) => `${API_BASE_URL}/aria/user/social_links/${id}`;
export const UPDATE_CERTIFICATIONS_API = (id: string) => `${API_BASE_URL}/aria/user/certifications/${id}`;
export const UPDATE_INTERESTS_API = (id: string) => `${API_BASE_URL}/aria/user/interests/${id}`;
export const UPDATE_PROFILE_API = (id: string) => `${API_BASE_URL}/aria/user/profile/${id}`;

//ATS ROutes
export const RESUME_EVALUATION_API = `${API_BASE_URL}/aria/ats/analyze`;
export const WAITLIST_API = `${API_BASE_URL}/aria/waitlist`;