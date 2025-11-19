import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState('journal');
  const navigate = useNavigate();

  const handleLogout = () => {
    // TODO: Implémenter la déconnexion
    navigate('/');
  };

  const tabs = [
    { id: 'journal', name: 'Journal de Formation', icon: '📔' },
    { id: 'documents', name: 'Mes Documents', icon: '📄' },
    { id: 'calendar', name: 'Calendrier', icon: '📅' },
    { id: 'entretiens', name: 'Entretiens', icon: '💬' },
    { id: 'notifications', name: 'Notifications', icon: '🔔' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">I</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">IZIA</h1>
                <p className="text-xs text-gray-500">Espace Étudiant</p>
              </div>
            </div>

            {/* User menu */}
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-primary-600 font-semibold text-sm">JD</span>
                </div>
                <div className="text-sm">
                  <p className="font-medium text-gray-700">John Doe</p>
                  <p className="text-xs text-gray-500">Apprenti - S8</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="text-gray-600 hover:text-gray-800 px-3 py-2 rounded-md text-sm font-medium transition"
              >
                Déconnexion
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8 overflow-x-auto" aria-label="Tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors
                  ${
                    activeTab === tab.id
                      ? 'border-primary-600 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }
                `}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.name}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'journal' && <JournalTab />}
        {activeTab === 'documents' && <DocumentsTab />}
        {activeTab === 'calendar' && <CalendarTab />}
        {activeTab === 'entretiens' && <EntretiensTab />}
        {activeTab === 'notifications' && <NotificationsTab />}
      </main>
    </div>
  );
};

// Composant Journal de Formation
const JournalTab = () => (
  <div className="space-y-6">
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">📔 Journal de Formation</h2>
      <p className="text-gray-600 mb-6">
        Renseignez vos activités mensuelles et consultez l'historique de votre formation.
      </p>

      {/* Bouton nouvelle note */}
      <button className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium mb-6 transition">
        + Ajouter une note mensuelle
      </button>

      {/* Liste des notes mensuelles */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-700 mb-3">Notes récentes</h3>
        
        {[
          { month: 'Novembre 2025', status: 'En cours', date: '2025-11-18' },
          { month: 'Octobre 2025', status: 'Validée', date: '2025-10-28' },
          { month: 'Septembre 2025', status: 'Validée', date: '2025-09-30' },
        ].map((note, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-semibold text-gray-800">{note.month}</h4>
                <p className="text-sm text-gray-500">Dernière modification: {note.date}</p>
              </div>
              <div className="flex items-center space-x-3">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  note.status === 'Validée' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {note.status}
                </span>
                <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
                  Consulter →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Composant Documents
const DocumentsTab = () => (
  <div className="space-y-6">
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">📄 Mes Documents</h2>
      <p className="text-gray-600 mb-6">
        Déposez et consultez vos livrables : fiches de synthèse, rapports, présentations.
      </p>

      {/* Catégories de documents */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { name: 'Fiches de synthèse', count: 3, icon: '📝', color: 'blue' },
          { name: 'Rapports de projet', count: 2, icon: '📊', color: 'green' },
          { name: 'Présentations', count: 5, icon: '📽️', color: 'purple' },
          { name: 'Mémoire final', count: 1, icon: '📘', color: 'red' },
          { name: 'États d\'avancement', count: 4, icon: '📈', color: 'yellow' },
          { name: 'Autres documents', count: 2, icon: '📎', color: 'gray' },
        ].map((category, index) => (
          <div
            key={index}
            className="border-2 border-gray-200 rounded-lg p-6 hover:border-primary-500 hover:shadow-lg transition cursor-pointer"
          >
            <div className="text-4xl mb-3">{category.icon}</div>
            <h3 className="font-semibold text-gray-800 mb-1">{category.name}</h3>
            <p className="text-sm text-gray-500">{category.count} document(s)</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Composant Calendrier
const CalendarTab = () => (
  <div className="space-y-6">
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">📅 Calendrier</h2>
      <p className="text-gray-600 mb-6">
        Consultez vos événements, soutenances et dates importantes.
      </p>

      {/* Vue calendrier simplifiée */}
      <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
        <div className="text-center text-gray-500 py-12">
          <div className="text-6xl mb-4">📅</div>
          <p className="text-lg">Calendrier interactif à venir</p>
          <p className="text-sm mt-2">Intégration avec React Big Calendar</p>
        </div>
      </div>

      {/* Événements à venir */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold text-gray-700 mb-3">Événements à venir</h3>
        <div className="space-y-3">
          {[
            { title: 'Soutenance Semestre 8', date: '2025-12-15', type: 'Soutenance' },
            { title: 'Entretien Tuteur', date: '2025-11-25', type: 'Entretien' },
            { title: 'Dépôt Mémoire Final', date: '2025-12-01', type: 'Échéance' },
          ].map((event, index) => (
            <div key={index} className="border-l-4 border-primary-600 bg-blue-50 p-4 rounded-r-lg">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold text-gray-800">{event.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">📅 {event.date}</p>
                </div>
                <span className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-xs font-medium">
                  {event.type}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// Composant Entretiens
const EntretiensTab = () => (
  <div className="space-y-6">
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">💬 Entretiens Semestriels</h2>
      <p className="text-gray-600 mb-6">
        Organisez vos entretiens avec votre tuteur pédagogique et maître d'apprentissage.
      </p>

      <button className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium mb-6 transition">
        + Organiser un entretien
      </button>

      {/* Liste des entretiens */}
      <div className="space-y-4">
        {[
          { semester: 'Semestre 8', status: 'À planifier', participants: ['Tuteur TP', 'Maître MA'] },
          { semester: 'Semestre 7', status: 'Effectué', date: '2025-06-20', participants: ['Tuteur TP', 'Maître MA'] },
        ].map((entretien, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-5">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h4 className="font-semibold text-gray-800">{entretien.semester}</h4>
                {entretien.date && (
                  <p className="text-sm text-gray-500 mt-1">Date: {entretien.date}</p>
                )}
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                entretien.status === 'Effectué' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-orange-100 text-orange-800'
              }`}>
                {entretien.status}
              </span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <span>Participants:</span>
              {entretien.participants.map((p, i) => (
                <span key={i} className="bg-gray-100 px-2 py-1 rounded">{p}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Composant Notifications
const NotificationsTab = () => (
  <div className="space-y-6">
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">🔔 Notifications</h2>
      <p className="text-gray-600 mb-6">
        Consultez vos notifications et ne manquez aucune échéance importante.
      </p>

      <div className="space-y-3">
        {[
          { type: 'warning', title: 'Échéance proche', message: 'Dépôt du rapport de projet dans 5 jours', time: 'Il y a 2h' },
          { type: 'info', title: 'Nouveau commentaire', message: 'Votre tuteur a commenté votre note mensuelle', time: 'Il y a 1 jour' },
          { type: 'success', title: 'Document validé', message: 'Votre fiche de synthèse a été validée', time: 'Il y a 2 jours' },
        ].map((notif, index) => (
          <div key={index} className={`border-l-4 p-4 rounded-r-lg ${
            notif.type === 'warning' ? 'border-yellow-500 bg-yellow-50' :
            notif.type === 'info' ? 'border-blue-500 bg-blue-50' :
            'border-green-500 bg-green-50'
          }`}>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h4 className="font-semibold text-gray-800 mb-1">{notif.title}</h4>
                <p className="text-sm text-gray-600">{notif.message}</p>
              </div>
              <span className="text-xs text-gray-500 whitespace-nowrap ml-4">{notif.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default StudentDashboard;
