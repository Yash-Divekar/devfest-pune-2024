<template>
  <div class="schedule-view-new">

    <!-- Filter Buttons -->
    <div class="filter-container mb-6">
      <v-chip v-for="filter in filters" :key="filter.value"
        :class="['filter-chip', { 'filter-active': activeFilter === filter.value }]"
        @click="activeFilter = filter.value" variant="outlined" size="large">
        {{ filter.label }}
      </v-chip>
    </div>

    <!-- Schedule Content -->
    <div class="schedule-content">
      <div v-for="(timeSlot, index) in groupedSessions" :key="index" class="time-slot-group mb-6">
        <div class="d-flex">
          <!-- Time Display -->
          <div class="time-column mr-4">
            <div class="time-label">
              <div class="time-start">{{ timeSlot.startTime }}</div>
              <div class="time-end">{{ timeSlot.endTime }}</div>
            </div>
          </div>

          <!-- Sessions -->
          <div class="sessions-column flex-grow-1">
            <div v-for="session in timeSlot.sessions" :key="session.id" class="session-card mb-4">
              <v-card
                :class="['session-card-content', getTrackColorClass(session.track), { 'clickable-card': hasSessionDetails(session) }]"
                elevation="2" rounded="lg" @click="hasSessionDetails(session) && showAbstract(session)">
                <v-card-text class="d-flex pa-4">
                  <!-- Session Details -->
                  <div class="session-details flex-grow-1">
                    <h3 class="session-title mb-2">{{ session.title || session.track || 'Session' }}</h3>
                    <p v-if="session.speakers && session.speakers.length > 0 && session.speakers[0]"
                      class="speaker-name mb-2">
                      {{ getSpeakerNameFromString(session.speakers[0]) }}
                      <span v-if="getSpeakerDesignationFromString(session.speakers[0])" class="mx-1">•</span>
                      {{ getSpeakerDesignationFromString(session.speakers[0]) }}
                    </p>

                    <div class="session-meta d-flex flex-wrap gap-2 mb-2">
                      <v-chip v-if="session.track" size="small" variant="outlined" class="room-chip">
                        {{ session.track }}
                      </v-chip>
                    </div>
                  </div>
                </v-card-text>
              </v-card>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Abstract Dialog -->
    <v-dialog v-model="abstractDialog" max-width="800">
      <v-card v-if="selectedSession">
        <v-card-title class="text-h5 font-weight-bold">{{ selectedSession.title }}</v-card-title>
        <v-card-text>
          <div class="mb-4">
            <p class="mb-2"><strong>Time:</strong> {{ selectedSession.time }}</p>
            <p class="mb-2"><strong>Track:</strong> {{ selectedSession.track }}</p>
          </div>

          <!-- Speakers Section -->
          <div v-if="selectedSession.speakers && selectedSession.speakers.length > 0" class="mb-4">
            <p class="text-h6 font-weight-medium mb-3">
              {{ selectedSession.speakers.length === 1 ? 'Speaker' : 'Speakers' }}
            </p>
            <v-list class="pa-0">
              <v-list-item v-for="(speaker, index) in selectedSession.speakers" :key="index" class="px-0 mb-2">
                <template v-slot:prepend>
                  <v-avatar color="primary" size="40" class="mr-3">
                    <span class="text-white">{{ getInitials(speaker) }}</span>
                  </v-avatar>
                </template>
                <v-list-item-title class="font-weight-medium">
                  {{ getSpeakerNameFromString(speaker) }}
                </v-list-item-title>
                <v-list-item-subtitle v-if="getSpeakerDesignationFromString(speaker)">
                  {{ getSpeakerDesignationFromString(speaker) }}
                </v-list-item-subtitle>
              </v-list-item>
            </v-list>
          </div>

          <!-- Description Section -->
          <div v-if="selectedSession.description" class="mt-4">
            <p class="text-h6 font-weight-medium mb-2">About this session</p>
            <p class="text-body-1">{{ selectedSession.description }}</p>
          </div>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="primary" variant="text" @click="abstractDialog = false">Close</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
const { sessionsData } = useJSONData();

const activeFilter = ref('all');
const abstractDialog = ref(false);
const selectedSession = ref(null);

// Dynamically get all unique tracks from sessions
const filters = computed(() => {
  const uniqueTracks = [...new Set(sessionsData.map(s => s.track).filter(Boolean))];
  const trackFilters = uniqueTracks.map(track => ({
    label: track,
    value: track
  }));
  return [
    { label: 'All', value: 'all' },
    ...trackFilters.sort((a, b) => {
      // Sort tracks: Main Event first, then Track 1, 2, 3, then others alphabetically
      if (a.label === 'Main Event') return -1;
      if (b.label === 'Main Event') return 1;
      if (a.label.startsWith('Track ')) {
        if (b.label.startsWith('Track ')) {
          return a.label.localeCompare(b.label);
        }
        return -1;
      }
      if (b.label.startsWith('Track ')) return 1;
      return a.label.localeCompare(b.label);
    })
  ];
});

// Parse time string to extract start and end times
const parseTime = (timeString) => {
  if (!timeString) return { start: null, end: null };
  const match = timeString.match(/(\d{1,2}:\d{2}\s*(?:AM|PM))\s+to\s+(\d{1,2}:\d{2}\s*(?:AM|PM))/i);
  if (match) {
    return { start: match[1], end: match[2] };
  }
  return { start: null, end: null };
};

// Group sessions by time slot
const groupedSessions = computed(() => {
  let filtered = sessionsData.filter(session => {
    // Show session if it has a track and time (required for scheduling)
    if (!session.track || !session.time) return false;

    if (activeFilter.value === 'all') return true;

    // Filter by exact track match
    return session.track === activeFilter.value;
  });

  // Group by time
  const grouped = {};
  filtered.forEach(session => {
    const { start, end } = parseTime(session.time);
    if (!start || !end) return;

    const timeKey = `${start}-${end}`;
    if (!grouped[timeKey]) {
      grouped[timeKey] = {
        startTime: start,
        endTime: end,
        sessions: []
      };
    }
    grouped[timeKey].sessions.push(session);
  });

  // Sort by time
  return Object.values(grouped).sort((a, b) => {
    const timeA = convertToMinutes(a.startTime);
    const timeB = convertToMinutes(b.startTime);
    return timeA - timeB;
  });
});

// Convert time string to minutes for sorting
const convertToMinutes = (timeStr) => {
  if (!timeStr) return 0;
  const match = timeStr.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!match) return 0;

  let hours = parseInt(match[1]);
  const minutes = parseInt(match[2]);
  const period = match[3].toUpperCase();

  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;

  return hours * 60 + minutes;
};

// Get track color class
const getTrackColorClass = (track) => {
  if (!track) return 'track-default';
  const trackLower = track.toLowerCase();
  if (trackLower.includes('main event')) return 'track-red';
  if (trackLower.includes('track 1')) return 'track-blue';
  if (trackLower.includes('track 2')) return 'track-green';
  if (trackLower.includes('track 3')) return 'track-orange';
  if (trackLower.includes('community lounge')) return 'track-purple';
  return 'track-default';
};

// Check if session has details to show in modal
const hasSessionDetails = (session) => {
  return (session.description && session.description.trim() !== '') ||
    (session.speakers && session.speakers.length > 0);
};

// Parse speaker name from "Name (Designation)" format
const getSpeakerNameFromString = (speakerString) => {
  if (!speakerString) return '';
  const match = speakerString.match(/^([^(]+)/);
  return match ? match[1].trim() : speakerString;
};

// Parse speaker designation from "Name (Designation)" format
const getSpeakerDesignationFromString = (speakerString) => {
  if (!speakerString) return '';
  const match = speakerString.match(/\(([^)]+)\)/);
  return match ? match[1].trim() : '';
};

// Get initials from speaker name
const getInitials = (speakerString) => {
  const name = getSpeakerNameFromString(speakerString);
  const words = name.split(' ').filter(word => word.length > 0);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0].charAt(0).toUpperCase();
  return (words[0].charAt(0) + words[words.length - 1].charAt(0)).toUpperCase();
};

// Show abstract
const showAbstract = (session) => {
  selectedSession.value = session;
  abstractDialog.value = true;
};
</script>

<style scoped>
.schedule-view-new {
  padding: 20px 0;
  width: 100%;
}

.schedule-content {
  width: 100%;
}

.filter-container {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.filter-chip {
  cursor: pointer;
  transition: all 0.3s ease;
}

.filter-active {
  background-color: #1976d2 !important;
  color: white !important;
  border-color: #1976d2 !important;
}

.time-slot-group {
  display: flex;
  align-items: flex-start;
  width: 100%;
}

.time-slot-group>.d-flex {
  width: 100%;
  display: flex;
  align-items: flex-start;
}

.time-column {
  width: 140px;
  min-width: 140px;
  max-width: 140px;
  flex-shrink: 0;
}

.time-label {
  text-align: right;
  padding-right: 16px;
  white-space: nowrap;
}

.time-start {
  font-size: 1.1rem;
  font-weight: 500;
}

.time-end {
  font-size: 0.85rem;
  color: #666;
}

.sessions-column {
  flex: 1;
  min-width: 0;
  width: 100%;
}

.session-card-content {
  border-left: 4px solid #e0e0e0;
  transition: all 0.3s ease;
}

.session-card-content:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15) !important;
}

.clickable-card {
  cursor: pointer;
}

.track-red {
  border-left-color: #EA4335;
}

.track-blue {
  border-left-color: #2196f3;
}

.track-green {
  border-left-color: #4caf50;
}

.track-orange {
  border-left-color: #ff9800;
}

.track-pink {
  border-left-color: #e91e63;
}

.track-purple {
  border-left-color: #9c27b0;
}

.track-default {
  border-left-color: #9e9e9e;
}


.session-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1a1a1a;
}

.speaker-name {
  color: #666;
  font-size: 0.95rem;
}

.session-meta {
  margin-top: 8px;
}

.room-chip {
  background-color: #f5f5f5;
}

@media (max-width: 768px) {
  .time-column {
    width: 100px;
    min-width: 100px;
    max-width: 100px;
  }

  .time-label {
    padding-right: 8px;
  }

  .session-card-content {
    flex-direction: column;
  }
}
</style>
