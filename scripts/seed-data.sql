-- Seed data for Church Management System

-- Insert sample campaigns
INSERT INTO campaigns (id, title, description, goal_amount, current_amount, start_date, end_date, status, created_by) VALUES
(uuid_generate_v4(), 'Church Roof Renovation', 'Help us renovate the church roof to ensure a safe worship environment for all parishioners.', 5000000.00, 1250000.00, '2024-01-01', '2024-12-31', 'active', (SELECT id FROM profiles WHERE role = 'admin' LIMIT 1)),
(uuid_generate_v4(), 'Youth Ministry Equipment', 'Purchase musical instruments and sound equipment for our growing youth ministry.', 2000000.00, 750000.00, '2024-02-01', '2024-06-30', 'active', (SELECT id FROM profiles WHERE role = 'admin' LIMIT 1)),
(uuid_generate_v4(), 'Christmas Charity Drive', 'Provide food and gifts to needy families in our community during Christmas season.', 1500000.00, 500000.00, '2024-11-01', '2024-12-25', 'active', (SELECT id FROM profiles WHERE role = 'admin' LIMIT 1));

-- Insert sample events
INSERT INTO events (id, title, description, event_type, start_datetime, end_datetime, location, max_attendees, registration_fee, requires_registration, created_by, status) VALUES
(uuid_generate_v4(), 'Sunday Mass', 'Weekly Sunday Mass service', 'mass', '2024-02-04 08:00:00+01', '2024-02-04 09:30:00+01', 'St. Mary Catholic Church', NULL, 0, false, (SELECT id FROM profiles WHERE role = 'priest' LIMIT 1), 'active'),
(uuid_generate_v4(), 'Confession', 'Weekly confession session', 'confession', '2024-02-03 16:00:00+01', '2024-02-03 18:00:00+01', 'St. Mary Catholic Church', NULL, 0, false, (SELECT id FROM profiles WHERE role = 'priest' LIMIT 1), 'active'),
(uuid_generate_v4(), 'Youth Retreat', 'Annual youth spiritual retreat', 'retreat', '2024-03-15 09:00:00+01', '2024-03-17 17:00:00+01', 'Mount Cameroon Retreat Center', 50, 25000, true, (SELECT id FROM profiles WHERE role = 'priest' LIMIT 1), 'active'),
(uuid_generate_v4(), 'Marriage Preparation Course', 'Pre-marriage counseling and preparation course', 'meeting', '2024-02-10 14:00:00+01', '2024-02-10 17:00:00+01', 'Parish Hall', 20, 10000, true, (SELECT id FROM profiles WHERE role = 'priest' LIMIT 1), 'active');

-- Insert sample groups
INSERT INTO groups (id, name, description, meeting_schedule, contact_info, is_active) VALUES
(uuid_generate_v4(), 'St. Cecilia Choir', 'Parish choir responsible for liturgical music during Mass and special celebrations', 'Wednesdays 6:00 PM, Sundays 7:00 AM', 'choir@stmarycameroon.org', true),
(uuid_generate_v4(), 'Youth Ministry', 'Active ministry for young adults aged 18-35, focusing on faith formation and community service', 'Saturdays 4:00 PM', 'youth@stmarycameroon.org', true),
(uuid_generate_v4(), 'Women''s Guild', 'Organization of women parishioners dedicated to prayer, fellowship, and charitable works', 'First Sunday of each month after Mass', 'women@stmarycameroon.org', true),
(uuid_generate_v4(), 'Knights of Columbus', 'Catholic men''s fraternal organization focused on charity, unity, fraternity, and patriotism', 'Second Thursday of each month 7:00 PM', 'knights@stmarycameroon.org', true),
(uuid_generate_v4(), 'Altar Servers', 'Young parishioners who assist the priest during Mass and other liturgical celebrations', 'Saturdays 10:00 AM for training', 'altarservers@stmarycameroon.org', true);

-- Insert sample announcements
INSERT INTO announcements (id, title, content, type, target_audience, scheduled_for, created_by, status) VALUES
(uuid_generate_v4(), 'Ash Wednesday Service', 'Join us for Ash Wednesday Mass on February 14th at 6:00 AM and 6:00 PM. Ashes will be distributed during both services. Let us begin this Lenten season with prayer and reflection.', 'event', 'all', '2024-02-12 08:00:00+01', (SELECT id FROM profiles WHERE role = 'admin' LIMIT 1), 'scheduled'),
(uuid_generate_v4(), 'Parish Fundraising Dinner', 'Our annual parish fundraising dinner will be held on March 2nd at 6:00 PM in the parish hall. Tickets are 15,000 XAF per person. Proceeds will support our roof renovation project.', 'event', 'all', '2024-02-15 10:00:00+01', (SELECT id FROM profiles WHERE role = 'admin' LIMIT 1), 'scheduled'),
(uuid_generate_v4(), 'First Communion Classes', 'Registration is now open for First Communion classes. Classes begin February 18th and meet every Sunday after 8:00 AM Mass. Contact the parish office to register your child.', 'sacrament', 'all', '2024-02-05 12:00:00+01', (SELECT id FROM profiles WHERE role = 'priest' LIMIT 1), 'scheduled');
