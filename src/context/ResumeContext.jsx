import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { defaultResume, generateId } from '../data/defaultResume';
import { saveToStorage, loadFromStorage, clearAllStorage } from '../utils/storage';
import { isProUser as checkProUser } from '../utils/license';

const ResumeContext = createContext(null);

const STORAGE_KEY = 'resume_data';
const TEMPLATE_KEY = 'selected_template';

/**
 * Resume reducer handles all state updates.
 * @param {object} state - Current state.
 * @param {object} action - Dispatched action.
 * @returns {object} New state.
 */
function resumeReducer(state, action) {
  switch (action.type) {
    case 'SET_PERSONAL_INFO': {
      return {
        ...state,
        resume: {
          ...state.resume,
          personalInfo: { ...state.resume.personalInfo, ...action.payload },
        },
      };
    }

    case 'SET_SUMMARY': {
      return {
        ...state,
        resume: { ...state.resume, summary: action.payload },
      };
    }

    case 'ADD_EXPERIENCE': {
      const newExp = {
        id: generateId(),
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        description: '',
      };
      return {
        ...state,
        resume: {
          ...state.resume,
          experience: [...state.resume.experience, newExp],
        },
      };
    }

    case 'UPDATE_EXPERIENCE': {
      return {
        ...state,
        resume: {
          ...state.resume,
          experience: state.resume.experience.map((exp) =>
            exp.id === action.payload.id ? { ...exp, ...action.payload.data } : exp
          ),
        },
      };
    }

    case 'DELETE_EXPERIENCE': {
      return {
        ...state,
        resume: {
          ...state.resume,
          experience: state.resume.experience.filter((exp) => exp.id !== action.payload),
        },
      };
    }

    case 'ADD_EDUCATION': {
      const newEdu = {
        id: generateId(),
        school: '',
        major: '',
        startDate: '',
        endDate: '',
        description: '',
      };
      return {
        ...state,
        resume: {
          ...state.resume,
          education: [...state.resume.education, newEdu],
        },
      };
    }

    case 'UPDATE_EDUCATION': {
      return {
        ...state,
        resume: {
          ...state.resume,
          education: state.resume.education.map((edu) =>
            edu.id === action.payload.id ? { ...edu, ...action.payload.data } : edu
          ),
        },
      };
    }

    case 'DELETE_EDUCATION': {
      return {
        ...state,
        resume: {
          ...state.resume,
          education: state.resume.education.filter((edu) => edu.id !== action.payload),
        },
      };
    }

    case 'ADD_SKILL': {
      if (state.resume.skills.includes(action.payload)) return state;
      return {
        ...state,
        resume: {
          ...state.resume,
          skills: [...state.resume.skills, action.payload],
        },
      };
    }

    case 'DELETE_SKILL': {
      return {
        ...state,
        resume: {
          ...state.resume,
          skills: state.resume.skills.filter((s) => s !== action.payload),
        },
      };
    }

    case 'SET_TEMPLATE': {
      return { ...state, selectedTemplate: action.payload };
    }

    case 'SET_IS_PRO': {
      return { ...state, isPro: action.payload };
    }

    case 'RESET': {
      return {
        resume: defaultResume,
        selectedTemplate: 'classic',
        isPro: checkProUser(),
      };
    }

    case 'LOAD_STATE': {
      return { ...state, ...action.payload };
    }

    default:
      return state;
  }
}

/**
 * ResumeProvider wraps the app and provides resume state + dispatch.
 */
export function ResumeProvider({ children }) {
  const [state, dispatch] = useReducer(resumeReducer, {
    resume: defaultResume,
    selectedTemplate: 'classic',
    isPro: false,
  });

  // Load saved data on mount
  useEffect(() => {
    const savedResume = loadFromStorage(STORAGE_KEY, null);
    const savedTemplate = loadFromStorage(TEMPLATE_KEY, 'classic');
    const proStatus = checkProUser();

    if (savedResume) {
      dispatch({
        type: 'LOAD_STATE',
        payload: {
          resume: savedResume,
          selectedTemplate: savedTemplate,
          isPro: proStatus,
        },
      });
    } else {
      dispatch({ type: 'SET_IS_PRO', payload: proStatus });
    }
  }, []);

  // Auto-save resume data whenever it changes
  useEffect(() => {
    saveToStorage(STORAGE_KEY, state.resume);
  }, [state.resume]);

  // Auto-save template selection
  useEffect(() => {
    saveToStorage(TEMPLATE_KEY, state.selectedTemplate);
  }, [state.selectedTemplate]);

  const resetResume = useCallback(() => {
    clearAllStorage();
    dispatch({ type: 'RESET' });
  }, []);

  return (
    <ResumeContext.Provider value={{ state, dispatch, resetResume }}>
      {children}
    </ResumeContext.Provider>
  );
}

/**
 * Custom hook to access resume context.
 * @returns {object} The resume context value.
 */
export function useResume() {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
}
