# School Management System

A full-stack web application for managing school information with React frontend and Express.js backend.

## Features

- **Add Schools**: Form with validation to add new schools
- **View Schools**: Grid display of schools like an e-commerce site
- **Image Upload**: Upload and store school images
- **Search**: Search schools by name, city, or state
- **Responsive Design**: Works on both mobile and desktop
- **MySQL Database**: Persistent data storage

## Tech Stack

### Frontend
- React.js with TypeScript
- React Hook Form for form handling
- Zod for validation
- Axios for API calls
- React Router for navigation
- CSS3 for styling

### Backend
- Express.js
- MySQL2 for database
- Multer for file uploads
- Express Validator for validation
- CORS for cross-origin requests

## Project Structure

```
school-management-fullstack/
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── AddSchool.jsx
│   │   │   ├── AddSchool.css
│   │   │   ├── ShowSchools.jsx
│   │   │   └── ShowSchools.css
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   └── App.css
│   └── package.json
├── backend/                  # Express backend
│   ├── config/
│   │   └── database.js
│   ├── middleware/
│   │   └── upload.js
│   ├── routes/
│   │   └── schools.js
│   ├── uploads/
│   │   └── schoolImages/
│   ├── server.js
│   ├── .env
│   └── package.json
└── README.md
```

## Database Schema

### Schools Table
```sql
CREATE TABLE schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  contact VARCHAR(15) NOT NULL,
  image TEXT,
  email_id VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
# Copy .env file and update with your MySQL credentials
cp .env.example .env
```

4. Update `.env` file:
```
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=school_management
DB_PORT=3306
PORT=5000
```

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Schools API

- `GET /api/schools` - Get all schools
- `POST /api/schools` - Create new school (with image upload)
- `GET /api/schools/:id` - Get single school
- `GET /api/health` - Health check

## Features Details

### Add School Form
- Form validation using react-hook-form and Zod
- Email validation
- Contact number validation (10-15 digits)
- Image upload with preview
- File size limit: 5MB
- Responsive design

### Show Schools Page
- Grid layout similar to e-commerce sites
- Search functionality
- Loading states with skeletons
- Empty state handling
- Responsive cards
- Image display with fallback

## Usage

1. **Adding a School**:
   - Click "Add New School" button
   - Fill in all required fields
   - Upload an image (optional)
   - Submit the form

2. **Viewing Schools**:
   - Schools are displayed in a grid layout
   - Use search bar to filter schools
   - Each card shows name, address, city, and image

3. **Search Schools**:
   - Search by school name, city, or state
   - Real-time filtering as you type

## Development

### Running in Development Mode

Backend:
```bash
cd backend
npm run dev
```

Frontend:
```bash
cd frontend
npm start
```

### Building for Production

Frontend:
```bash
cd frontend
npm run build
```

Backend:
```bash
cd backend
npm start
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.