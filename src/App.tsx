import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Activity, 
  AlertCircle, 
  Play, 
  Square, 
  RotateCcw,
  ArrowRight,
  Search,
  Filter,
  CheckCircle,
  Clock,
  XCircle,
  Zap,
  Monitor
} from 'lucide-react';

interface ActivityItem {
  id: string;
  action: string;
  timestamp: string;
  status: 'success' | 'pending' | 'error';
}

interface ErrorItem {
  id: string;
  description: string;
  timestamp: string;
  severity: 'high' | 'medium' | 'low';
  suggestedFix: string;
}

interface FlowStage {
  name: string;
  status: 'success' | 'pending' | 'error';
  timestamp: string;
}

type Page = 'home' | 'dataflow' | 'errors';
type AssistantStatus = 'active' | 'idle' | 'error';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [assistantStatus, setAssistantStatus] = useState<AssistantStatus>('active');
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');

  const recentActivities: ActivityItem[] = [
    { id: '1', action: 'Data input received', timestamp: '2 minutes ago', status: 'success' },
    { id: '2', action: 'Model processed request', timestamp: '5 minutes ago', status: 'success' },
    { id: '3', action: 'Preprocessing started', timestamp: '8 minutes ago', status: 'pending' },
    { id: '4', action: 'Error detected in pipeline', timestamp: '12 minutes ago', status: 'error' },
  ];

  const flowStages: FlowStage[] = [
    { name: 'Input', status: 'success', timestamp: '10:30 AM' },
    { name: 'Preprocessing', status: 'success', timestamp: '10:31 AM' },
    { name: 'Model Inference', status: 'pending', timestamp: '10:32 AM' },
    { name: 'Output', status: 'pending', timestamp: '--' },
  ];

  const errorLogs: ErrorItem[] = [
    { id: 'E101', description: 'Missing input data', timestamp: '10:25 AM', severity: 'high', suggestedFix: 'Check input source' },
    { id: 'E102', description: 'Model timeout', timestamp: '10:27 AM', severity: 'medium', suggestedFix: 'Restart model process' },
    { id: 'E103', description: 'Incorrect data format', timestamp: '10:29 AM', severity: 'low', suggestedFix: 'Verify preprocessing rules' },
    { id: 'E104', description: 'Network connection lost', timestamp: '10:20 AM', severity: 'high', suggestedFix: 'Check network connectivity' },
    { id: 'E105', description: 'Memory usage high', timestamp: '10:15 AM', severity: 'medium', suggestedFix: 'Optimize memory allocation' },
  ];

  const filteredErrors = errorLogs.filter(error => {
    const matchesSearch = error.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         error.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeverity = severityFilter === 'all' || error.severity === severityFilter;
    return matchesSearch && matchesSeverity;
  });

  const getStatusColor = (status: AssistantStatus) => {
    switch (status) {
      case 'active': return 'from-white to-gray-200';
      case 'idle': return 'from-gray-400 to-gray-500';
      case 'error': return 'from-gray-800 to-black';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-black/40 text-white border-gray-800';
      case 'medium': return 'bg-gray-800/40 text-gray-200 border-gray-600';
      case 'low': return 'bg-gray-600/40 text-gray-300 border-gray-500';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getFlowStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return <CheckCircle className="w-5 h-5 text-white" />;
      case 'pending': return <Clock className="w-5 h-5 text-gray-400 animate-pulse" />;
      case 'error': return <XCircle className="w-5 h-5 text-black" />;
    }
  };

  const NavButton = ({ page, icon: Icon, label }: { page: Page; icon: any; label: string }) => (
    <button
      onClick={() => setCurrentPage(page)}
      className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-300 ${
        currentPage === page
          ? 'bg-white text-black shadow-lg shadow-white/20'
          : 'text-gray-400 hover:text-white hover:bg-white/10'
      }`}
    >
      <Icon className="w-5 h-5 mb-1" />
      <span className="text-xs font-medium">{label}</span>
    </button>
  );

  const HomePage = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent mb-2">
          AI Assistant Dashboard
        </h1>
        <p className="text-gray-400">Monitor and control your AI workflow</p>
      </div>

      {/* Status Card */}
      <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-white">Assistant Status</h2>
          <div className={`p-3 rounded-full bg-gradient-to-r ${getStatusColor(assistantStatus)} shadow-lg`}>
            <Monitor className={`w-6 h-6 ${assistantStatus === 'active' ? 'text-black' : 'text-white'}`} />
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${getStatusColor(assistantStatus)} animate-pulse`}></div>
          <span className="text-lg font-medium capitalize text-white">{assistantStatus}</span>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-xl">
        <h2 className="text-xl font-semibold text-white mb-4">Recent Activities</h2>
        <div className="space-y-3">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="flex items-center space-x-3 p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-200">
              <div className={`w-2 h-2 rounded-full ${
                activity.status === 'success' ? 'bg-white' :
                activity.status === 'pending' ? 'bg-yellow-400 animate-pulse' :
                'bg-black'
              }`}></div>
              <div className="flex-1">
                <p className="text-white font-medium">{activity.action}</p>
                <p className="text-gray-400 text-sm">{activity.timestamp}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button className="bg-gradient-to-r from-white to-gray-200 hover:from-gray-100 hover:to-white text-black font-semibold py-4 px-6 rounded-xl shadow-lg shadow-white/25 transition-all duration-300 hover:scale-105 hover:shadow-white/40">
          <Play className="w-5 h-5 mx-auto mb-2" />
          Start Flow
        </button>
        <button className="bg-gradient-to-r from-gray-800 to-black hover:from-gray-700 hover:to-gray-900 text-white font-semibold py-4 px-6 rounded-xl shadow-lg shadow-black/25 transition-all duration-300 hover:scale-105 hover:shadow-black/40">
          <Square className="w-5 h-5 mx-auto mb-2" />
          Stop Flow
        </button>
        <button className="bg-gradient-to-r from-gray-600 to-gray-800 hover:from-gray-500 hover:to-gray-700 text-white font-semibold py-4 px-6 rounded-xl shadow-lg shadow-gray-600/25 transition-all duration-300 hover:scale-105 hover:shadow-gray-600/40">
          <RotateCcw className="w-5 h-5 mx-auto mb-2" />
          Reset Flow
        </button>
      </div>
    </div>
  );

  const DataFlowPage = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent mb-2">
          Data Flow Visualization
        </h1>
        <p className="text-gray-400">Monitor your data pipeline in real-time</p>
      </div>

      {/* Flow Diagram */}
      <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-xl">
        <div className="space-y-6 md:space-y-0 md:flex md:items-center md:justify-between md:space-x-6">
          {flowStages.map((stage, index) => (
            <React.Fragment key={stage.name}>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-white">{stage.name}</h3>
                  {getFlowStatusIcon(stage.status)}
                </div>
                <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${
                  stage.status === 'success' ? 'bg-white/20 text-white border-white/30' :
                  stage.status === 'pending' ? 'bg-gray-500/20 text-gray-400 border-gray-500/30' :
                  'bg-black/20 text-black border-black/30'
                }`}>
                  {stage.status.charAt(0).toUpperCase() + stage.status.slice(1)}
                </div>
                <p className="text-gray-400 text-sm mt-2">Last: {stage.timestamp}</p>
              </div>
              {index < flowStages.length - 1 && (
                <div className="flex justify-center md:flex-col md:items-center">
                  <ArrowRight className="w-6 h-6 text-white md:rotate-0 rotate-90" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-xl">
        <h2 className="text-xl font-semibold text-white mb-4">Pipeline Progress</h2>
        <div className="relative">
          <div className="w-full bg-gray-800 rounded-full h-3">
            <div className="bg-gradient-to-r from-white to-gray-300 h-3 rounded-full transition-all duration-1000 ease-out" style={{ width: '60%' }}></div>
          </div>
          <p className="text-gray-400 text-sm mt-2">Processing: Model Inference (60% complete)</p>
        </div>
      </div>
    </div>
  );

  const ErrorLogsPage = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent mb-2">
          Error & Mistake Logs
        </h1>
        <p className="text-gray-400">Track and resolve system issues</p>
      </div>

      {/* Latest Error Alert */}
      <div className="bg-gradient-to-r from-black/40 to-gray-900/40 backdrop-blur-lg rounded-2xl p-6 border border-gray-800 shadow-xl shadow-black/20">
        <div className="flex items-center space-x-3 mb-3">
          <AlertCircle className="w-6 h-6 text-white" />
          <h2 className="text-xl font-bold text-white">Latest Error</h2>
        </div>
        <div className="space-y-2">
          <p className="text-white font-semibold">{errorLogs[0].id} - {errorLogs[0].description}</p>
          <p className="text-gray-200">Suggested Fix: {errorLogs[0].suggestedFix}</p>
          <p className="text-gray-400 text-sm">{errorLogs[0].timestamp}</p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search errors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/20 rounded-xl pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-white/50 focus:ring-1 focus:ring-white/25 transition-all duration-200"
          />
        </div>
        <select
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value as any)}
          className="bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/50 focus:ring-1 focus:ring-white/25 transition-all duration-200"
        >
          <option value="all">All Severities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      {/* Error List */}
      <div className="space-y-4">
        {filteredErrors.map((error) => (
          <div key={error.id} className="bg-white/5 backdrop-blur-lg rounded-xl p-4 border border-white/20 shadow-lg hover:shadow-xl hover:bg-white/10 transition-all duration-300">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="font-mono text-white font-semibold">{error.id}</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getSeverityColor(error.severity)}`}>
                    {error.severity.toUpperCase()}
                  </span>
                </div>
                <h3 className="text-white font-medium mb-1">{error.description}</h3>
                <p className="text-gray-400 text-sm mb-2">Fix: {error.suggestedFix}</p>
                <p className="text-gray-500 text-xs">{error.timestamp}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800">
      {/* Main Content */}
      <div className="pb-20 md:pb-6">
        <div className="container mx-auto px-4 py-6">
          {currentPage === 'home' && <HomePage />}
          {currentPage === 'dataflow' && <DataFlowPage />}
          {currentPage === 'errors' && <ErrorLogsPage />}
        </div>
      </div>

      {/* Bottom Navigation - Mobile First */}
      <div className="fixed bottom-0 left-0 right-0 bg-black/40 backdrop-blur-xl border-t border-white/20 md:relative md:bg-transparent md:border-t-0">
        <div className="container mx-auto px-4">
          <nav className="flex justify-around py-2 md:justify-center md:space-x-8 md:py-4">
            <NavButton page="home" icon={Home} label="Home" />
            <NavButton page="dataflow" icon={Activity} label="Data Flow" />
            <NavButton page="errors" icon={AlertCircle} label="Error Logs" />
          </nav>
        </div>
      </div>
    </div>
  );
}

export default App;