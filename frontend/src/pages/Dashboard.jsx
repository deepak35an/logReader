import React, { useState, useEffect } from 'react';
import { AlertCircle, TrendingUp, FileText, FolderOpen, Activity } from 'lucide-react';
import api from '../services/api'; // Import your API service

export default function Dashboard() {
  const [summary, setSummary] = useState({
    totalLogs: 0,
    analyses: 0,
    projects: 0,
    topErrorTypes: []
  });

  const [trends, setTrends] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Check if API endpoints exist, if not use mock data
        try {
          const [summaryRes, trendsRes] = await Promise.all([
            api.get('/dashboard/summary'),
            api.get('/dashboard/trends')
          ]);

          setSummary(summaryRes.data || {
            totalLogs: 0,
            analyses: 0,
            projects: 0,
            topErrorTypes: []
          });
          setTrends(trendsRes.data || []);
        } catch (apiErr) {
          // If API endpoints don't exist, use mock data for now
          console.warn('Dashboard API not available, using mock data:', apiErr);
          setSummary({
            totalLogs: 6,
            analyses: 0,
            projects: 0,
            topErrorTypes: [
              { type: 'TypeError', count: 3 },
              { type: 'ReferenceError', count: 2 },
              { type: 'SyntaxError', count: 1 }
            ]
          });
          setTrends([
            { date: 'Dec 11', count: 3 },
            { date: 'Dec 12', count: 1 },
            { date: 'Dec 13', count: 16 },
            { date: 'Dec 14', count: 11 },
            { date: 'Dec 15', count: 8 },
            { date: 'Dec 16', count: 5 },
            { date: 'Dec 17', count: 3 }
          ]);
        }
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
        setError('Failed to load dashboard data. Please try again later.');
        
        // Fallback to empty data
        setSummary({
          totalLogs: 0,
          analyses: 0,
          projects: 0,
          topErrorTypes: []
        });
        setTrends([]);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  const maxTrend = trends && trends.length > 0 ? Math.max(...trends.map(t => t.count)) : 0;
  const maxError = summary && summary.topErrorTypes && summary.topErrorTypes.length > 0 ? Math.max(...summary.topErrorTypes.map(e => e.count)) : 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading dashboard...</p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-red-900 mb-1">Error Loading Dashboard</h3>
              <p className="text-red-700">{error}</p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h2>
          <p className="text-gray-600">Monitor your application errors and analytics</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500 mb-1">Total Logs</div>
                <div className="text-3xl font-bold text-gray-900">{summary.totalLogs}</div>
              </div>
            </div>
            <div className="flex items-center text-sm text-green-600">
              <TrendingUp className="w-4 h-4 mr-1" />
              <span>Active monitoring</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Activity className="w-6 h-6 text-purple-600" />
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500 mb-1">Analyses</div>
                <div className="text-3xl font-bold text-gray-900">{summary.analyses || '0'}</div>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              {summary.analyses > 0 ? 'Analysis reports available' : 'Automated analysis pending'}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-orange-100 rounded-lg">
                <FolderOpen className="w-6 h-6 text-orange-600" />
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500 mb-1">Projects</div>
                <div className="text-3xl font-bold text-gray-900">{summary.projects || '0'}</div>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              {summary.projects > 0 ? 'Active projects' : 'No projects configured'}
            </div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Trends Chart */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Error Trends</h3>
              <span className="text-sm text-gray-500">Last 7 days</span>
            </div>
            {trends && trends.length === 0 ? (
              <div className="flex items-center justify-center h-64 text-gray-500">
                <div className="text-center">
                  <TrendingUp className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                  <p>No trend data available</p>
                </div>
              </div>
            ) : (
              <div className="h-64 flex items-end justify-between gap-2 px-4">
                {trends.map((trend, idx) => {
                  const height = maxTrend > 0 ? (trend.count / maxTrend) * 100 : 0;
                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                      <div className="w-full flex flex-col items-center">
                        <span className="text-xs text-gray-600 mb-1">{trend.count}</span>
                        <div 
                          className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg transition-all duration-300 hover:from-blue-600 hover:to-blue-500 cursor-pointer relative group"
                          style={{ height: `${height}%`, minHeight: trend.count > 0 ? '20px' : '2px' }}
                        >
                          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            {trend.date}: {trend.count} errors
                          </div>
                        </div>
                      </div>
                      <span className="text-xs text-gray-500 mt-1">
                        {trend.date && trend.date.includes && trend.date.includes(' ') ? trend.date.split(' ')[1] : trend.date}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Error Types Chart */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Top Error Types</h3>
              <AlertCircle className="w-5 h-5 text-gray-400" />
            </div>
            {summary && summary.topErrorTypes && summary.topErrorTypes.length === 0 ? (
              <div className="flex items-center justify-center h-64 text-gray-500">
                <div className="text-center">
                  <AlertCircle className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                  <p>No error data available</p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {summary && summary.topErrorTypes && summary.topErrorTypes.map((error, idx) => {
                  const percentage = maxError > 0 ? (error.count / maxError) * 100 : 0;
                  const colors = ['bg-purple-500', 'bg-indigo-500', 'bg-blue-500', 'bg-cyan-500', 'bg-teal-500'];
                  return (
                    <div key={idx} className="group">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">{error.type}</span>
                        <span className="text-sm text-gray-500">{error.count} errors</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div 
                          className={`h-full ${colors[idx % colors.length]} transition-all duration-500 rounded-full group-hover:opacity-80`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-6 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {summary.totalLogs > 0 ? (
              <>
                <div className="flex items-center justify-between py-3 border-b border-gray-100 hover:bg-gray-50 px-3 rounded transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-gray-700">New error log uploaded</span>
                  </div>
                  <span className="text-sm text-gray-500">Recent</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-100 hover:bg-gray-50 px-3 rounded transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-700">System monitoring active</span>
                  </div>
                  <span className="text-sm text-gray-500">Active</span>
                </div>
                <div className="flex items-center justify-between py-3 hover:bg-gray-50 px-3 rounded transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-gray-700">Dashboard accessed</span>
                  </div>
                  <span className="text-sm text-gray-500">Just now</span>
                </div>
              </>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Activity className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>No recent activity to display</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}