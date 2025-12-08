import { faBook, faStar, faTrophy } from '@fortawesome/free-solid-svg-icons';

export const achievementsList = {
  COURSE_COMPLETED: {
    id: 'COURSE_COMPLETED',
    title: 'Course Complete!',
    description: 'Finish your first course.',
    icon: faBook,
  },
  HIGH_FLYER: {
    id: 'HIGH_FLYER',
    title: 'High Flyer',
    description: 'Complete a course with 90% or more.',
    icon: faStar,
  },
  MASTER_LEARNER: {
    id: 'MASTER_LEARNER',
    title: 'Master Learner',
    description: 'Complete three courses.',
    icon: faTrophy,
  },
};
