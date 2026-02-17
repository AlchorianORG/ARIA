import axios from 'axios';
import api from '@/lib/axios';
import { showError, showSuccess } from '@/lib/toast';
import { ME_API, UPDATE_EDUCATION_API, UPDATE_PROJECTS_API} from '@/utils/Api';
import { Education } from '@/app/dashboard/education/types';
import { Project } from '@/app/dashboard/projects/types';
export const fetchMe = async (token: string) => {
  const res = await axios.get(
    `${ME_API}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data.data;
};

// Get current logged-in user
export const getCurrentUser = async () => {
  try {
    const res = await api.get(ME_API);
    return res.data?.data; 
  } catch (err: any) {
    console.error(err);
    throw new Error(err?.response?.data?.message || err?.message || 'Failed to load user');
  }
};

export const updateEducation = async (userId: string, educationList: Education[]) => {

  console.log(UPDATE_EDUCATION_API(userId));
  try {
    const res = await api.patch(UPDATE_EDUCATION_API(userId), { education: educationList });
    return res.data?.data; // assuming backend returns updated user data
  } catch (err: any) {
    console.error(err);
    throw new Error(err?.response?.data?.message || err?.message || 'Failed to update education');
  }
};

export const updateProjects = async(userId:string,projectList:Project[]) => {

  console.log(UPDATE_PROJECTS_API(userId));
  try {
    const res = await api.patch(UPDATE_PROJECTS_API(userId),{projects:projectList});
    return res.data?.data;
  } catch (err:any) {
    console.error(err);
    throw new Error(err?.response?.data?.message || err?.message || 'Failed to update Project');
  }
}