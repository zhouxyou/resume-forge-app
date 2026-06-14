import React from 'react';
import { ResumeProvider } from './context/ResumeContext';
import Header from './components/Header';
import EditorPanel from './components/Editor/EditorPanel';
import PreviewPanel from './components/Preview/PreviewPanel';
import LandingPage from './components/LandingPage';
import { useTranslation } from 'react-i18next';

function AppContent() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = React.useState('editor');
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (isMobile) {
    return (
      <div className="min-h-screen flex flex-col bg-bg">
        <Header />
        <div className="flex border-b border-gray-200 bg-white">
          <button
            className={`flex-1 py-3 text-center text-sm font-medium transition-colors ${
              activeTab === 'editor'
                ? 'text-primary-dark border-b-2 border-primary-light'
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('editor')}
          >
            {t('editor')}
          </button>
          <button
            className={`flex-1 py-3 text-center text-sm font-medium transition-colors ${
              activeTab === 'preview'
                ? 'text-primary-dark border-b-2 border-primary-light'
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('preview')}
          >
            {t('preview')}
          </button>
        </div>
        <div className="flex-1 overflow-auto">
          {activeTab === 'editor' ? <EditorPanel /> : <PreviewPanel />}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-bg">
      <Header />
      <div className="flex-1 flex overflow-hidden">
        <div className="w-[420px] min-w-[420px] border-r border-gray-200 bg-white overflow-y-auto">
          <EditorPanel />
        </div>
        <div className="flex-1 overflow-y-auto bg-gray-100">
          <PreviewPanel />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [showEditor, setShowEditor] = React.useState(false);

  if (!showEditor) {
    return <LandingPage onStart={() => setShowEditor(true)} />;
  }

  return (
    <ResumeProvider>
      <AppContent />
    </ResumeProvider>
  );
}
