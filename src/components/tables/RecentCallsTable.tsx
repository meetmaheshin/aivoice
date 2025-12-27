'use client';

import { VapiCall, VapiUtils } from '../../lib/vapi';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

interface RecentCallsTableProps {
  calls: VapiCall[];
  isLoading?: boolean;
  onViewDetails?: (call: VapiCall) => void;
  onEndCall?: (callId: string) => void;
}

export default function RecentCallsTable({ calls, isLoading, onViewDetails, onEndCall }: RecentCallsTableProps) {
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="p-6">
          <div className="animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-16 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'ended':
        return 'success';
      case 'in-progress':
        return 'info';
      case 'queued':
        return 'warning';
      case 'ringing':
        return 'warning';
      default:
        return 'default';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Recent Calls</h3>
        <p className="mt-1 text-sm text-gray-500">
          Latest voice calls with status and performance metrics
        </p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Call ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Duration
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Cost
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Started
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {calls.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                  <div className="flex flex-col items-center">
                    <svg className="w-12 h-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <p className="text-lg font-medium text-gray-900 mb-1">No calls found</p>
                    <p className="text-gray-500">Call activity will appear here</p>
                  </div>
                </td>
              </tr>
            ) : (
              calls.map((call) => {
                const duration = VapiUtils.calculateCallDuration(call.startedAt, call.endedAt);
                const isActive = VapiUtils.isCallActive(call.status || '');
                
                return (
                  <tr key={call.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {call.id.substring(0, 8)}...
                      </div>
                      {call.assistantId && (
                        <div className="text-sm text-gray-500">
                          Assistant: {call.assistantId.substring(0, 8)}...
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 capitalize">
                        {call.type ? call.type.replace(/([A-Z])/g, ' $1').trim() : 'Unknown'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant={getStatusVariant(call.status || 'unknown')}>
                        {VapiUtils.getCallStatusLabel(call.status || 'unknown')}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {duration > 0 ? VapiUtils.formatDuration(duration) : '--'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {call.cost ? VapiUtils.formatCurrency(call.cost) : '--'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {call.startedAt ? (
                        <>
                          {new Date(call.startedAt).toLocaleDateString()} <br />
                          {new Date(call.startedAt).toLocaleTimeString()}
                        </>
                      ) : (
                        new Date(call.createdAt).toLocaleDateString()
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end space-x-2">
                        {onViewDetails && (
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => onViewDetails(call)}
                          >
                            View
                          </Button>
                        )}
                        {isActive && onEndCall && (
                          <Button
                            variant="error"
                            size="sm"
                            onClick={() => onEndCall(call.id)}
                          >
                            End
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      
      {calls.length > 0 && (
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            Showing {calls.length} recent calls
          </p>
        </div>
      )}
    </div>
  );
} 
