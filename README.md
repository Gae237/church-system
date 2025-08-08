# Church Management System (CMS)

A comprehensive, modern Church Management System built specifically for Catholic parishes in Cameroon. This system provides a complete solution for managing parishioners, sacraments, donations, events, and communications.

## 🌟 Features

### Authentication & Authorization
- **Role-based access control** (Admin, Priest, Parishioner)
- **Secure JWT authentication** with email/password
- **Password reset functionality**
- **Profile management**

### Member Management
- **Complete parishioner database** with detailed profiles
- **Advanced search and filtering** with pagination
- **CSV/Excel import/export** capabilities
- **Member registration and onboarding**

### Sacrament Management
- **Digital sacrament records** (Baptism, Confirmation, Marriage, First Communion)
- **PDF certificate generation** with official templates
- **Payment tracking** for sacrament fees
- **Witness and officiant records**

### Donations & Tithes
- **Mobile money integration** (MTN MoMo, Orange Money)
- **Multiple donation types** (Tithe, Offering, Special, Campaign)
- **Automated receipt generation**
- **Personal donation history**
- **Admin financial reports**

### Events & Calendar
- **Event management system** with RSVP functionality
- **Mass schedules and confession times**
- **Event registration with optional fees**
- **Calendar integration**

### Campaigns & Fundraising
- **Fundraising campaign management**
- **Progress tracking with visual indicators**
- **Goal setting and monitoring**
- **Campaign-specific donations**

### Communication
- **Bulk messaging system** (Email, WhatsApp, SMS)
- **Scheduled announcements**
- **Church bulletin management**
- **Targeted messaging by groups**

### Dashboard & Analytics
- **Role-specific dashboards**
- **Real-time statistics**
- **Activity tracking**
- **Financial reporting**

## 🛠️ Technology Stack

### Frontend
- **Next.js 14** with App Router
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **shadcn/ui** component library
- **Framer Motion** for animations
- **Lucide React** for icons

### Backend
- **Next.js API Routes**
- **Supabase** (PostgreSQL database)
- **Row Level Security (RLS)**
- **Real-time subscriptions**

### Authentication
- **Supabase Auth** with JWT
- **Role-based permissions**
- **Secure password handling**

### Payments
- **MTN Mobile Money API** integration
- **Orange Money API** integration
- **Transaction tracking**
- **Receipt generation**

### File Storage
- **Supabase Storage** for certificates and media
- **PDF generation** for certificates
- **Image optimization**

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account
- MTN MoMo and Orange Money API credentials (for production)

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone https://github.com/your-org/church-management-system.git
   cd church-management-system
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Set up environment variables**
   \`\`\`bash
   cp .env.example .env.local
   \`\`\`
   Fill in your Supabase credentials and other configuration values.

4. **Set up the database**
   - Create a new Supabase project
   - Run the SQL scripts in the `scripts/` folder:
     - `database-setup.sql` - Creates tables and policies
     - `campaign-functions.sql` - Creates database functions
     - `seed-data.sql` - Adds sample data

5. **Run the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

6. **Open your browser**
   Navigate to `http://localhost:3000`

### Default Admin Account
After running the seed data, you can create an admin account through the signup form and then manually update the role in the database:

\`\`\`sql
UPDATE profiles SET role = 'admin' WHERE email = 'your-email@example.com';
\`\`\`

## 📱 Mobile Money Integration

### MTN Mobile Money
The system integrates with MTN MoMo API for seamless mobile payments. Configure your API credentials in the environment variables.

### Orange Money
Orange Money integration allows parishioners to donate using their Orange Money accounts.

**Note**: The current implementation includes mock payment processors. For production, you'll need to integrate with the actual MTN MoMo and Orange Money APIs.

## 🔐 Security Features

- **Row Level Security (RLS)** on all database tables
- **JWT token authentication**
- **Role-based access control**
- **Input validation and sanitization**
- **HTTPS enforcement**
- **Rate limiting** on API endpoints

## 📊 Database Schema

The system uses a comprehensive PostgreSQL schema with the following main tables:

- `profiles` - User profiles and member information
- `sacraments` - Sacrament records and certificates
- `donations` - Donation transactions and history
- `campaigns` - Fundraising campaigns
- `events` - Church events and activities
- `announcements` - Communication and bulletins
- `groups` - Ministry and group management

## 🎨 UI/UX Design

The interface features:
- **Church-appropriate color palette** (Blue, Gold, White)
- **Fully responsive design** for mobile and desktop
- **Intuitive navigation** with role-based menus
- **Accessibility compliance** with ARIA labels
- **Dark/light mode support**
- **Smooth animations** and transitions

## 📈 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Configure environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Manual Deployment
1. Build the application: `npm run build`
2. Start the production server: `npm start`
3. Configure your web server (Nginx, Apache) to proxy to the Next.js server

## 🤝 Contributing

We welcome contributions from the community! Please read our contributing guidelines and submit pull requests for any improvements.

### Development Guidelines
- Follow TypeScript best practices
- Use conventional commit messages
- Add tests for new features
- Update documentation as needed

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Email: support@churchcms.org
- Documentation: [docs.churchcms.org](https://docs.churchcms.org)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with love for the Catholic Church community in Cameroon
- Special thanks to all contributors and beta testers
- Inspired by the need for modern parish management tools

---

**May God bless this project and all who use it to serve His people.**
