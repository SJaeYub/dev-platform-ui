import React, { useState } from 'react';
import { Search, Bell, Settings, Code, Database, Cloud, Activity, Users, GitBranch, Terminal, Moon, Sun, Menu, X } from 'lucide-react';

const DeveloperPlatformUI = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  const navItems = [
    { id: 'overview', icon: Activity, label: '대시보드' },
    { id: 'projects', icon: Code, label: '프로젝트' },
    { id: 'databases', icon: Database, label: '데이터베이스' },
    { id: 'deployments', icon: Cloud, label: '배포' },
    { id: 'apis', icon: Terminal, label: 'API' },
    { id: 'team', icon: Users, label: '팀' },
  ];

  const projects = [
    { name: 'Auth Service', status: 'running', health: 98, commits: 234 },
    { name: 'Payment API', status: 'running', health: 100, commits: 156 },
    { name: 'Analytics Dashboard', status: 'deploying', health: 85, commits: 89 },
    { name: 'Mobile Backend', status: 'stopped', health: 0, commits: 445 },
  ];

  const recentActivity = [
    { action: '배포 완료', project: 'Auth Service', time: '5분 전', user: '김개발' },
    { action: '코드 푸시', project: 'Payment API', time: '12분 전', user: '이프론트' },
    { action: '이슈 생성', project: 'Analytics Dashboard', time: '1시간 전', user: '박백엔드' },
    { action: 'PR 병합', project: 'Mobile Backend', time: '2시간 전', user: '최풀스택' },
  ];

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      {/* Header */}
      <header className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-50`}>
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className={`lg:hidden p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'} transition-colors`}
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Code size={20} className="text-white" />
              </div>
              <h1 className="text-xl font-bold">DevPlatform</h1>
            </div>
          </div>

          <div className="flex-1 max-w-xl mx-8 hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="프로젝트, API, 문서 검색..."
                className={`w-full pl-10 pr-4 py-2 rounded-lg ${
                  darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-100 border-gray-300'
                } border focus:outline-none focus:ring-2 focus:ring-blue-500`}
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'} transition-colors`}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'} transition-colors relative`}>
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'} transition-colors`}>
              <Settings size={20} />
            </button>
            <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-blue-500 rounded-full"></div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-40 w-64 ${
          darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        } border-r transition-transform duration-200 ease-in-out`}
        style={{ marginTop: '73px' }}>
          <nav className="p-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === item.id
                    ? 'bg-blue-600 text-white'
                    : darkMode
                    ? 'hover:bg-gray-700 text-gray-300'
                    : 'hover:bg-gray-100 text-gray-700'
                }`}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className={`m-4 p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-blue-50'} border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
            <h3 className="font-semibold mb-2 text-sm">💡 Quick Tip</h3>
            <p className={`text-xs ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              API 문서를 확인하려면 터미널 메뉴를 클릭하세요
            </p>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8" style={{ marginTop: '73px' }}>
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[
              { label: '활성 프로젝트', value: '12', change: '+3', color: 'blue' },
              { label: '총 배포', value: '847', change: '+24', color: 'green' },
              { label: 'API 호출', value: '2.4M', change: '+12%', color: 'purple' },
              { label: '팀 멤버', value: '24', change: '+2', color: 'orange' },
            ].map((stat, idx) => (
              <div
                key={idx}
                className={`${
                  darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
                } border rounded-xl p-6 hover:shadow-lg transition-shadow`}
              >
                <div className="flex justify-between items-start mb-2">
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {stat.label}
                  </p>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    stat.color === 'blue' ? 'bg-blue-500/20 text-blue-400' :
                    stat.color === 'green' ? 'bg-green-500/20 text-green-400' :
                    stat.color === 'purple' ? 'bg-purple-500/20 text-purple-400' :
                    'bg-orange-500/20 text-orange-400'
                  }`}>
                    {stat.change}
                  </span>
                </div>
                <p className="text-3xl font-bold">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">프로젝트</h2>
              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2">
                <Code size={18} />
                새 프로젝트
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {projects.map((project, idx) => (
                <div
                  key={idx}
                  className={`${
                    darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
                  } border rounded-xl p-6 hover:shadow-lg transition-shadow`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold mb-1">{project.name}</h3>
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${
                          project.status === 'running' ? 'bg-green-500' :
                          project.status === 'deploying' ? 'bg-yellow-500' : 'bg-gray-500'
                        }`}></span>
                        <span className="text-sm text-gray-400 capitalize">{project.status}</span>
                      </div>
                    </div>
                    <button className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}>
                      <Settings size={18} />
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">Health</span>
                        <span className="font-semibold">{project.health}%</span>
                      </div>
                      <div className={`h-2 rounded-full overflow-hidden ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                        <div
                          className={`h-full ${
                            project.health > 90 ? 'bg-green-500' :
                            project.health > 70 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${project.health}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <div className="flex items-center gap-1">
                        <GitBranch size={16} />
                        <span>{project.commits} commits</span>
                      </div>
                      <button className="text-blue-400 hover:text-blue-300">상세보기 →</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div>
            <h2 className="text-2xl font-bold mb-4">최근 활동</h2>
            <div className={`${
              darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            } border rounded-xl overflow-hidden`}>
              {recentActivity.map((activity, idx) => (
                <div
                  key={idx}
                  className={`p-4 ${idx !== recentActivity.length - 1 ? `border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}` : ''} ${darkMode ? 'hover:bg-gray-750' : 'hover:bg-gray-50'} transition-colors`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div>
                        <p className="font-medium">{activity.action}</p>
                        <p className="text-sm text-gray-400">
                          {activity.project} · {activity.user}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm text-gray-400">{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default DeveloperPlatformUI;
