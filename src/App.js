import React, { useState } from 'react';
import { Bot, Plus, Trash2, Globe } from 'lucide-react';

const MetaAdsCoach = () => {
  const [clients, setClients] = useState([]);
  const [newClient, setNewClient] = useState({
    name: '',
    industry: '',
    hasWebsite: null
  });

  const addClient = () => {
    if (newClient.name && newClient.industry) {
      const client = {
        id: Date.now(),
        ...newClient,
        createdAt: new Date().toLocaleDateString('tr-TR')
      };
      setClients([...clients, client]);
      setNewClient({ name: '', industry: '', hasWebsite: null });
    }
  };

  const deleteClient = (id) => {
    setClients(clients.filter(client => client.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <Bot className="w-12 h-12 text-blue-600 mr-4" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Meta Ads AI Koç
            </h1>
          </div>
          <p className="text-xl text-gray-600">
            Yapay zeka destekli profesyonel Meta reklam stratejisti
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <Plus className="w-6 h-6 text-blue-600 mr-3" />
            Yeni Müşteri Ekle
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Firma Adı *
              </label>
              <input 
                type="text"
                value={newClient.name}
                onChange={(e) => setNewClient({...newClient, name: e.target.value})}
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                placeholder="Firma adını girin"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Sektör *
              </label>
              <select
                value={newClient.industry}
                onChange={(e) => setNewClient({...newClient, industry: e.target.value})}
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Sektör seçin</option>
                <option value="E-ticaret">E-ticaret</option>
                <option value="SaaS">SaaS/Teknoloji</option>
                <option value="Emlak">Emlak</option>
                <option value="Eğitim">Eğitim</option>
                <option value="Sağlık">Sağlık & Güzellik</option>
                <option value="Finans">Finans</option>
                <option value="Restoran">Restoran & F&B</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Website *
              </label>
              <div className="flex space-x-4 pt-2">
                <label className="flex items-center">
                  <input 
                    type="radio" 
                    name="hasWebsite" 
                    checked={newClient.hasWebsite === true}
                    onChange={() => setNewClient({...newClient, hasWebsite: true})}
                    className="mr-2"
                  />
                  <span>Var</span>
                </label>
                <label className="flex items-center">
                  <input 
                    type="radio" 
                    name="hasWebsite" 
                    checked={newClient.hasWebsite === false}
                    onChange={() => setNewClient({...newClient, hasWebsite: false})}
                    className="mr-2"
                  />
                  <span>Yok</span>
                </label>
              </div>
            </div>
          </div>
          
          <button 
            onClick={addClient}
            disabled={!newClient.name || !newClient.industry || newClient.hasWebsite === null}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center"
          >
            <Plus className="w-5 h-5 mr-2" />
            Müşteri Ekle
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clients.map((client) => (
            <div key={client.id} className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {client.name}
                  </h3>
                  <div className="flex gap-2">
                    <span className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
                      {client.industry}
                    </span>
                    {client.hasWebsite === false && (
                      <span className="bg-orange-100 text-orange-800 text-sm px-3 py-1 rounded-full flex items-center">
                        <Globe className="w-3 h-3 mr-1" />
                        Website Yok
                      </span>
                    )}
                  </div>
                </div>
                <button 
                  onClick={() => deleteClient(client.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
              
              <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
                <Bot className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 font-medium">AI Koç Yakında!</p>
                <p className="text-sm text-gray-500 mt-2">
                  Claude API entegrasyonu ekleniyor...
                </p>
              </div>
            </div>
          ))}
        </div>

        {clients.length === 0 && (
          <div className="text-center py-20">
            <Bot className="w-20 h-20 text-gray-400 mx-auto mb-6" />
            <h3 className="text-2xl font-semibold text-gray-900 mb-3">
              İlk müşterinizi ekleyin
            </h3>
            <p className="text-gray-600">
              Başlamak için yukarıdaki forma müşteri bilgilerini girin.
            </p>
          </div>
        )}

        <div className="mt-12 bg-green-100 p-6 rounded-xl">
          <h3 className="text-lg font-bold text-green-800 mb-2">
            🎉 Tebrikler! Kurulum Başarılı
          </h3>
          <div className="text-green-700">
            <p>✅ React uygulaması çalışıyor</p>
            <p>✅ Müşteri ekleme sistemi aktif</p>
            <p>✅ Responsive tasarım hazır</p>
            <p>🔄 AI Chat özelliği yakında eklenecek</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetaAdsCoach;