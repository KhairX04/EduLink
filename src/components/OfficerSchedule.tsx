import { ArrowLeft, Calendar, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';

interface OfficerScheduleProps {
  onBack: () => void;
}

interface BlockedSlot {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  reason: string;
}

export function OfficerSchedule({ onBack }: OfficerScheduleProps) {
  const [blockedSlots, setBlockedSlots] = useState<BlockedSlot[]>([
    { id: '1', date: '2024-12-05', startTime: '09:00', endTime: '17:00', reason: 'Annual Leave' },
    { id: '2', date: '2024-12-12', startTime: '14:00', endTime: '16:00', reason: 'Department Meeting' },
  ]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newSlot, setNewSlot] = useState({
    date: '',
    startTime: '',
    endTime: '',
    reason: '',
  });

  const handleAddSlot = () => {
    if (newSlot.date && newSlot.startTime && newSlot.endTime && newSlot.reason) {
      const slot: BlockedSlot = {
        id: Date.now().toString(),
        ...newSlot,
      };
      setBlockedSlots([...blockedSlots, slot]);
      setNewSlot({ date: '', startTime: '', endTime: '', reason: '' });
      setShowAddForm(false);
      alert('Schedule updated successfully. Email notification sent to administrators.');
    }
  };

  const handleDeleteSlot = (id: string) => {
    if (confirm('Are you sure you want to remove this blocked time?')) {
      setBlockedSlots(blockedSlots.filter(slot => slot.id !== id));
      alert('Blocked time removed. Email notification sent to administrators.');
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </button>
        <h1 className="text-2xl text-foreground mb-2" style={{ fontWeight: 700 }}>Update My Schedule</h1>
        <p className="text-muted-foreground">Manage your availability by blocking out unavailable times</p>
      </div>

      {/* Add Button */}
      <div className="mb-6">
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 px-4 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
          style={{ fontWeight: 600 }}
        >
          <Plus className="w-5 h-5" />
          Block Time Slot
        </button>
      </div>

      {/* Add Form */}
      {showAddForm && (
        <div className="bg-card border border-border rounded-xl p-6 mb-6">
          <h3 className="text-lg text-foreground mb-4" style={{ fontWeight: 600 }}>Block New Time Slot</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-foreground mb-2">Date</label>
              <input
                type="date"
                value={newSlot.date}
                onChange={(e) => setNewSlot({ ...newSlot, date: e.target.value })}
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-foreground mb-2">Start Time</label>
                <input
                  type="time"
                  value={newSlot.startTime}
                  onChange={(e) => setNewSlot({ ...newSlot, startTime: e.target.value })}
                  className="w-full px-4 py-3 bg-input-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm text-foreground mb-2">End Time</label>
                <input
                  type="time"
                  value={newSlot.endTime}
                  onChange={(e) => setNewSlot({ ...newSlot, endTime: e.target.value })}
                  className="w-full px-4 py-3 bg-input-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-foreground mb-2">Reason (Optional)</label>
              <input
                type="text"
                value={newSlot.reason}
                onChange={(e) => setNewSlot({ ...newSlot, reason: e.target.value })}
                placeholder="e.g., Annual Leave, Meeting, Training"
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowAddForm(false)}
                className="px-6 py-3 border border-border rounded-lg text-foreground hover:bg-muted transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddSlot}
                className="flex-1 bg-primary text-primary-foreground py-3 rounded-lg hover:opacity-90 transition-opacity"
                style={{ fontWeight: 600 }}
              >
                Add Blocked Time
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Blocked Slots List */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <Calendar className="w-6 h-6 text-primary" />
            <h2 className="text-lg text-foreground" style={{ fontWeight: 600 }}>Blocked Time Slots</h2>
          </div>
        </div>

        {blockedSlots.length > 0 ? (
          <div className="divide-y divide-border">
            {blockedSlots.map((slot) => (
              <div key={slot.id} className="p-6 flex items-start justify-between hover:bg-muted/20 transition-colors">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-foreground" style={{ fontWeight: 600 }}>{slot.date}</h3>
                    {slot.reason && (
                      <span className="text-xs bg-muted px-2 py-1 rounded text-muted-foreground">
                        {slot.reason}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {slot.startTime} - {slot.endTime}
                  </p>
                </div>
                <button
                  onClick={() => handleDeleteSlot(slot.id)}
                  className="p-2 hover:bg-destructive/10 rounded-lg transition-colors"
                  title="Remove"
                >
                  <Trash2 className="w-5 h-5 text-destructive" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center">
            <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
            <p className="text-muted-foreground">No blocked time slots</p>
            <p className="text-sm text-muted-foreground mt-1">Click "Block Time Slot" to add unavailable times</p>
          </div>
        )}
      </div>

      {/* Info Box */}
      <div className="mt-6 bg-accent/50 border border-border rounded-lg p-4">
        <div className="flex gap-3">
          <Calendar className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm text-foreground mb-1" style={{ fontWeight: 600 }}>Schedule Updates</h4>
            <p className="text-sm text-muted-foreground">
              When you block a time slot, schools will not be able to request visits during that period. 
              Any changes will trigger email notifications to relevant administrators.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
