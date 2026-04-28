import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  IconButton,
  Avatar,
  Switch,
  FormControlLabel,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Visibility,
  VisibilityOff,
  Article,
  Announcement,
  School,
  Event,
  TrendingUp,
} from '@mui/icons-material';

interface NewsItem {
  id: string;
  title: string;
  content: string;
  author: string;
  authorId: string;
  category: 'academic' | 'event' | 'announcement' | 'general';
  priority: 'low' | 'medium' | 'high';
  targetAudience: 'all' | 'students' | 'faculty' | 'admin';
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  views: number;
  tags: string[];
}

const mockNews: NewsItem[] = [
  {
    id: '1',
    title: 'Spring 2024 Semester Registration Opens',
    content: 'Registration for Spring 2024 semester is now open. Students can register for courses through the student portal. Please ensure all prerequisites are met before registration.',
    author: 'Dr. Sarah Johnson',
    authorId: 'FAC001',
    category: 'academic',
    priority: 'high',
    targetAudience: 'students',
    isActive: true,
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
    views: 245,
    tags: ['registration', 'spring2024', 'academic'],
  },
  {
    id: '2',
    title: 'Annual Science Fair 2024',
    content: 'Join us for the Annual Science Fair on March 15th, 2024. Students from all departments are encouraged to participate and showcase their innovative projects.',
    author: 'Prof. Michael Brown',
    authorId: 'FAC002',
    category: 'event',
    priority: 'medium',
    targetAudience: 'all',
    isActive: true,
    createdAt: '2024-01-10',
    updatedAt: '2024-01-10',
    views: 189,
    tags: ['science fair', 'event', '2024'],
  },
  {
    id: '3',
    title: 'Library Hours Extended During Exam Period',
    content: 'The library will be open 24/7 during the exam period from February 20th to March 10th. Study rooms are available for group study sessions.',
    author: 'Library Administration',
    authorId: 'ADMIN001',
    category: 'announcement',
    priority: 'medium',
    targetAudience: 'students',
    isActive: true,
    createdAt: '2024-01-08',
    updatedAt: '2024-01-08',
    views: 156,
    tags: ['library', 'exam period', 'study'],
  },
  {
    id: '4',
    title: 'Faculty Meeting Schedule Update',
    content: 'The monthly faculty meeting has been rescheduled to February 25th at 2:00 PM in Conference Room B. All faculty members are required to attend.',
    author: 'Dean Office',
    authorId: 'ADMIN002',
    category: 'announcement',
    priority: 'high',
    targetAudience: 'faculty',
    isActive: false,
    createdAt: '2024-01-05',
    updatedAt: '2024-01-12',
    views: 78,
    tags: ['faculty meeting', 'schedule'],
  },
];

export const News: React.FC = () => {
  const [news, setNews] = useState<NewsItem[]>(mockNews);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterAudience, setFilterAudience] = useState('all');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingNews, setEditingNews] = useState<NewsItem | null>(null);
  const [formData, setFormData] = useState<Partial<NewsItem>>({});

  const handleAddNews = () => {
    setEditingNews(null);
    setFormData({});
    setOpenDialog(true);
  };

  const handleEditNews = (newsItem: NewsItem) => {
    setEditingNews(newsItem);
    setFormData(newsItem);
    setOpenDialog(true);
  };

  const handleDeleteNews = (id: string) => {
    setNews(news.filter(item => item.id !== id));
  };

  const handleToggleActive = (id: string) => {
    setNews(news.map(item => 
      item.id === id ? { ...item, isActive: !item.isActive } : item
    ));
  };

  const handleSaveNews = () => {
    if (editingNews) {
      setNews(news.map(item => 
        item.id === editingNews.id ? { 
          ...item, 
          ...formData, 
          updatedAt: new Date().toISOString().split('T')[0] 
        } : item
      ));
    } else {
      const newNews: NewsItem = {
        id: Date.now().toString(),
        title: formData.title || '',
        content: formData.content || '',
        author: formData.author || '',
        authorId: formData.authorId || '',
        category: formData.category || 'general',
        priority: formData.priority || 'medium',
        targetAudience: formData.targetAudience || 'all',
        isActive: formData.isActive !== undefined ? formData.isActive : true,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
        views: 0,
        tags: formData.tags || [],
      };
      setNews([newNews, ...news]);
    }
    setOpenDialog(false);
  };

  const filteredNews = news.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
    const matchesAudience = filterAudience === 'all' || item.targetAudience === filterAudience;
    return matchesSearch && matchesCategory && matchesAudience;
  });

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'academic': return '#4CAF50';
      case 'event': return '#2196F3';
      case 'announcement': return '#FF9800';
      case 'general': return '#9E9E9E';
      default: return '#9E9E9E';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#f44336';
      case 'medium': return '#FF9800';
      case 'low': return '#4CAF50';
      default: return '#9E9E9E';
    }
  };

  const getAudienceColor = (audience: string) => {
    switch (audience) {
      case 'all': return '#9C27B0';
      case 'students': return '#2196F3';
      case 'faculty': return '#4CAF50';
      case 'admin': return '#FF9800';
      default: return '#9E9E9E';
    }
  };

  const totalViews = news.reduce((sum, item) => sum + item.views, 0);
  const activeNews = news.filter(item => item.isActive).length;
  const highPriorityNews = news.filter(item => item.priority === 'high').length;

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', color: '#1A1A1A' }}>
        News Management
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Article sx={{ fontSize: 40, color: '#4CAF50', mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {news.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total News
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Visibility sx={{ fontSize: 40, color: '#2196F3', mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {activeNews}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Active News
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <TrendingUp sx={{ fontSize: 40, color: '#FF9800', mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {totalViews.toLocaleString()}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Views
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Announcement sx={{ fontSize: 40, color: '#f44336', mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {highPriorityNews}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    High Priority
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Controls */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
            <TextField
              placeholder="Search news..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{ minWidth: 300 }}
            />
            <FormControl sx={{ minWidth: 150 }}>
              <InputLabel>Category</InputLabel>
              <Select
                value={filterCategory}
                label="Category"
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                <MenuItem value="all">All Categories</MenuItem>
                <MenuItem value="academic">Academic</MenuItem>
                <MenuItem value="event">Event</MenuItem>
                <MenuItem value="announcement">Announcement</MenuItem>
                <MenuItem value="general">General</MenuItem>
              </Select>
            </FormControl>
            <FormControl sx={{ minWidth: 150 }}>
              <InputLabel>Audience</InputLabel>
              <Select
                value={filterAudience}
                label="Audience"
                onChange={(e) => setFilterAudience(e.target.value)}
              >
                <MenuItem value="all">All Audiences</MenuItem>
                <MenuItem value="students">Students</MenuItem>
                <MenuItem value="faculty">Faculty</MenuItem>
                <MenuItem value="admin">Admin</MenuItem>
              </Select>
            </FormControl>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={handleAddNews}
              sx={{ ml: 'auto' }}
            >
              Add News
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* News List */}
      <Grid container spacing={3}>
        {filteredNews.map((item) => (
          <Grid item xs={12} md={6} key={item.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    <Chip
                      label={item.category}
                      size="small"
                      sx={{
                        bgcolor: getCategoryColor(item.category),
                        color: 'white',
                        textTransform: 'capitalize',
                      }}
                    />
                    <Chip
                      label={item.priority}
                      size="small"
                      sx={{
                        bgcolor: getPriorityColor(item.priority),
                        color: 'white',
                        textTransform: 'capitalize',
                      }}
                    />
                    <Chip
                      label={item.targetAudience}
                      size="small"
                      sx={{
                        bgcolor: getAudienceColor(item.targetAudience),
                        color: 'white',
                        textTransform: 'capitalize',
                      }}
                    />
                  </Box>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={item.isActive}
                        onChange={() => handleToggleActive(item.id)}
                        size="small"
                      />
                    }
                    label=""
                  />
                </Box>
                
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                  {item.title}
                </Typography>
                
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {item.content.length > 150 ? `${item.content.substring(0, 150)}...` : item.content}
                </Typography>
                
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ width: 24, height: 24, mr: 1, bgcolor: '#0172ff' }}>
                    {item.author.charAt(0)}
                  </Avatar>
                  <Typography variant="caption" color="text.secondary">
                    {item.author} • {new Date(item.createdAt).toLocaleDateString()}
                  </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="caption" color="text.secondary">
                    {item.views} views
                  </Typography>
                  <Box>
                    <IconButton
                      size="small"
                      onClick={() => handleEditNews(item)}
                      sx={{ color: '#2196F3' }}
                    >
                      <Edit />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleDeleteNews(item.id)}
                      sx={{ color: '#f44336' }}
                    >
                      <Delete />
                    </IconButton>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Add/Edit News Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingNews ? 'Edit News' : 'Add New News'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="News Title"
                value={formData.title || ''}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Content"
                multiline
                rows={6}
                value={formData.content || ''}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Author"
                value={formData.author || ''}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Author ID"
                value={formData.authorId || ''}
                onChange={(e) => setFormData({ ...formData, authorId: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select
                  value={formData.category || 'general'}
                  label="Category"
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                >
                  <MenuItem value="academic">Academic</MenuItem>
                  <MenuItem value="event">Event</MenuItem>
                  <MenuItem value="announcement">Announcement</MenuItem>
                  <MenuItem value="general">General</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Priority</InputLabel>
                <Select
                  value={formData.priority || 'medium'}
                  label="Priority"
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
                >
                  <MenuItem value="low">Low</MenuItem>
                  <MenuItem value="medium">Medium</MenuItem>
                  <MenuItem value="high">High</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Target Audience</InputLabel>
                <Select
                  value={formData.targetAudience || 'all'}
                  label="Target Audience"
                  onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value as any })}
                >
                  <MenuItem value="all">All</MenuItem>
                  <MenuItem value="students">Students</MenuItem>
                  <MenuItem value="faculty">Faculty</MenuItem>
                  <MenuItem value="admin">Admin</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControlLabel
                control={
                  <Switch
                    checked={formData.isActive !== undefined ? formData.isActive : true}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  />
                }
                label="Active"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleSaveNews} variant="contained">
            {editingNews ? 'Update' : 'Add'} News
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};






