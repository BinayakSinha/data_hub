import { Box, Paper, Typography } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import type { Dataset } from '../../../types/dataset';

interface DashboardMetricsProps {
  datasets: Dataset[];
}

// 1. Helper logic to process the raw data for our charts
const processChartData = (datasets: Dataset[]) => {
  // Data for the Bar Chart
  const rowData = datasets.map(d => ({
    name: d.name.substring(0, 15) + '...', // Truncate long names
    rows: d.rows
  }));

  // Data for the Pie Chart
  const statusCounts = datasets.reduce((acc, curr) => {
    acc[curr.status] = (acc[curr.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const statusData = Object.keys(statusCounts).map(key => ({
    name: key,
    value: statusCounts[key]
  }));

  return { rowData, statusData };
};

// 2. The MUI Theme colors for our Pie Chart
const COLORS = {
  Raw: '#94a3b8',       // Slate
  Processing: '#4f46e5', // Indigo
  Cleaned: '#10b981',    // Emerald
  Archived: '#ef4444'    // Red
};

export const DashboardMetrics = ({ datasets }: DashboardMetricsProps) => {
  const { rowData, statusData } = processChartData(datasets);

  return (
    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3, mt: 4 }}>
      
      {/* Bar Chart: Rows per Dataset */}
      <Paper elevation={0} sx={{ flex: 2, p: 3, border: '1px solid #e2e8f0', borderRadius: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>Data Volume per Pipeline</Typography>
        <Box sx={{ height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rowData}>
              <XAxis dataKey="name" tick={{ fontSize: 12 }} interval={0} angle={-25} textAnchor="end" height={60} />
              <YAxis tickFormatter={(value) => `${value / 1000}k`} />
              <Tooltip cursor={{ fill: '#f1f5f9' }} />
              <Bar dataKey="rows" fill="#4f46e5" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </Paper>

      {/* Pie Chart: Status Distribution */}
      <Paper elevation={0} sx={{ flex: 1, p: 3, border: '1px solid #e2e8f0', borderRadius: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>System Status</Typography>
        <Box sx={{ height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS] || '#000'} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </Box>
      </Paper>

    </Box>
  );
};