-- Demo data for NeuroHaven. Run after 01_schema.sql.

delete from families where is_demo;
delete from spaces;

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Priya', 'Malleshwaram', 13.01180, 77.57497, 'Big fans of parks early in the morning before the crowds.', 'verified', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Aarav', 4, 3, 2, array['Trains & vehicles','Music']::text[], 'Signs or gestures', array['Being touched']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Arjun', 'BTM Layout', 12.91900, 77.60188, 'Weekend playdates are our thing. Short and calm works best for us.', 'verified', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Diya', 11, 4, 3, array['Books & stories','Music','Drawing & art','Water play']::text[], 'Signs or gestures', array['Bright lights','Loud sudden noises']::text[]),
  ((select id from f), 'Kabir', 4, 2, 2, array['Lego & building','Swinging & climbing']::text[], 'Speaks fluently', array['Unstructured time']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Meera', 'Indiranagar', 12.96333, 77.64524, 'Looking for families who get it. Happy to host or travel.', 'community', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Ira', 6, 2, 2, array['Music','Lego & building','Sand & slime']::text[], 'Speaks fluently', array['Being touched']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Rahul', 'BTM Layout', 12.91478, 77.60020, 'We love slow mornings and finding places where nobody stares at a meltdown.', 'verified', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Vihaan', 7, 2, 1, array['Books & stories','Dinosaurs','Sand & slime','Video games']::text[], 'Signs or gestures', array['Loud sudden noises']::text[]),
  ((select id from f), 'Myra', 8, 2, 2, array['Lego & building','Water play','Drawing & art','Numbers & letters']::text[], 'Speaks fluently', array['Waiting / queues']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Ananya', 'Hebbal', 13.04387, 77.59096, 'Weekend playdates are our thing. Short and calm works best for us.', 'community', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Reyansh', 10, 1, 1, array['Lego & building','Video games']::text[], 'Non-speaking / uses AAC', array['Waiting / queues','Loud sudden noises']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Vikram', 'Indiranagar', 12.97132, 77.64840, 'Big fans of parks early in the morning before the crowds.', 'community', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Anika', 3, 4, 4, array['Animals','Puzzles','Water play','Lego & building']::text[], 'Signs or gestures', array['Bright lights']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Kavya', 'HSR Layout', 12.90732, 77.65612, 'Parent of two, always up for chai while the kids play.', 'verified', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Advik', 6, 3, 3, array['Numbers & letters','Books & stories','Video games','Sand & slime']::text[], 'Signs or gestures', array['Bright lights']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Sameer', 'JP Nagar', 12.91397, 77.59079, 'Big fans of parks early in the morning before the crowds.', 'verified', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Saanvi', 4, 2, 1, array['Lego & building','Water play']::text[], 'Non-speaking / uses AAC', array['Loud sudden noises','Bright lights']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Fatima', 'Indiranagar', 12.97891, 77.63950, 'Parent of two, always up for chai while the kids play.', 'verified', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Ayaan', 7, 1, 1, array['Numbers & letters','Books & stories','Dinosaurs']::text[], 'Non-speaking / uses AAC', array['Bright lights','Crowds']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Rohan', 'JP Nagar', 12.91112, 77.58622, 'Looking for families who get it. Happy to host or travel.', 'verified', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Kiara', 4, 4, 5, array['Animals','Lego & building','Books & stories']::text[], 'Few words', array['Being touched','Waiting / queues']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Lakshmi', 'Jayanagar', 12.93860, 77.59214, 'Parent of two, always up for chai while the kids play.', 'verified', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Dhruv', 5, 3, 3, array['Numbers & letters','Lego & building']::text[], 'Few words', array['Waiting / queues','Being touched']::text[]),
  ((select id from f), 'Tara', 6, 2, 3, array['Music','Drawing & art']::text[], 'Few words', array['Loud sudden noises','Bright lights']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Daniel', 'HSR Layout', 12.91880, 77.65141, 'My kid lights up around other kids who share their obsessions.', 'verified', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Arnav', 6, 1, 2, array['Animals','Space & planets']::text[], 'Speaks fluently', array['Crowds']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Sneha', 'Malleshwaram', 13.01007, 77.57440, 'Parent of two, always up for chai while the kids play.', 'community', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Zoya', 10, 1, 1, array['Numbers & letters','Books & stories']::text[], 'Speaks fluently', array['Being touched','Strong smells']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Karthik', 'Koramangala', 12.92612, 77.62737, 'We love slow mornings and finding places where nobody stares at a meltdown.', 'verified', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Ishaan', 5, 4, 5, array['Puzzles','Space & planets']::text[], 'Few words', array['Strong smells']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Aisha', 'HSR Layout', 12.90765, 77.64600, 'New to the city and would love to find our people.', 'verified', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Navya', 5, 2, 2, array['Lego & building','Sand & slime','Swinging & climbing','Drawing & art']::text[], 'Few words', array['Being touched']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Nikhil', 'Marathahalli', 12.96553, 77.69197, 'Weekend playdates are our thing. Short and calm works best for us.', 'verified', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Rudra', 9, 1, 1, array['Drawing & art','Books & stories','Lego & building']::text[], 'Few words', array['Crowds','Waiting / queues']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Divya', 'Koramangala', 12.94099, 77.61496, 'New to the city and would love to find our people.', 'verified', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Aditi', 9, 1, 1, array['Lego & building','Swinging & climbing']::text[], 'Few words', array['Waiting / queues']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Joseph', 'JP Nagar', 12.90234, 77.59456, 'Big fans of parks early in the morning before the crowds.', 'verified', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Neel', 4, 4, 5, array['Sand & slime','Trains & vehicles']::text[], 'Speaks fluently', array['Waiting / queues','Unstructured time']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Pooja', 'Koramangala', 12.93428, 77.63393, 'Parent of two, always up for chai while the kids play.', 'verified', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Riya', 8, 4, 3, array['Puzzles','Sand & slime','Music']::text[], 'Signs or gestures', array['Loud sudden noises','Being touched']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Imran', 'Hebbal', 13.03251, 77.58919, 'We love slow mornings and finding places where nobody stares at a meltdown.', 'verified', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Om', 11, 4, 3, array['Swinging & climbing','Books & stories']::text[], 'Speaks fluently', array['Unstructured time','Strong smells']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Shreya', 'Jayanagar', 12.94014, 77.58558, 'Looking for families who get it. Happy to host or travel.', 'community', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Sara', 8, 4, 5, array['Space & planets','Numbers & letters','Puzzles']::text[], 'Speaks fluently', array['Loud sudden noises','Waiting / queues']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Aditya', 'Marathahalli', 12.96276, 77.69349, 'Weekend playdates are our thing. Short and calm works best for us.', 'verified', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Yash', 5, 4, 4, array['Dinosaurs','Space & planets','Trains & vehicles']::text[], 'Speaks fluently', array['Waiting / queues']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Neha', 'BTM Layout', 12.92326, 77.61235, 'Big fans of parks early in the morning before the crowds.', 'verified', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Mira', 10, 2, 2, array['Water play','Puzzles']::text[], 'Speaks fluently', array['Being touched']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Suresh', 'Hebbal', 13.03470, 77.59932, 'Weekend playdates are our thing. Short and calm works best for us.', 'verified', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Veer', 3, 3, 4, array['Animals','Puzzles']::text[], 'Non-speaking / uses AAC', array['Waiting / queues','Loud sudden noises']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Zara', 'Indiranagar', 12.96392, 77.64271, 'We love slow mornings and finding places where nobody stares at a meltdown.', 'verified', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Pihu', 6, 4, 4, array['Drawing & art','Trains & vehicles']::text[], 'Signs or gestures', array['Crowds']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Manoj', 'Hebbal', 13.02918, 77.58872, 'Looking for families who get it. Happy to host or travel.', 'verified', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Krish', 5, 2, 3, array['Books & stories','Drawing & art']::text[], 'Signs or gestures', array['Waiting / queues','Loud sudden noises']::text[]),
  ((select id from f), 'Ahana', 8, 1, 1, array['Animals','Lego & building']::text[], 'Signs or gestures', array['Waiting / queues','Strong smells']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Ritu', 'Indiranagar', 12.96371, 77.64172, 'Parent of two, always up for chai while the kids play.', 'verified', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Ved', 7, 1, 1, array['Trains & vehicles','Drawing & art','Numbers & letters']::text[], 'Speaks fluently', array['Waiting / queues']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Thomas', 'HSR Layout', 12.91908, 77.63794, 'Big fans of parks early in the morning before the crowds.', 'verified', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Inaya', 8, 1, 1, array['Animals','Sand & slime']::text[], 'Speaks fluently', array['Loud sudden noises','Waiting / queues']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Deepa', 'Indiranagar', 12.96781, 77.64725, 'Big fans of parks early in the morning before the crowds.', 'community', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Aarav', 5, 4, 4, array['Space & planets','Animals','Books & stories','Video games']::text[], 'Few words', array['Crowds']::text[]),
  ((select id from f), 'Diya', 8, 2, 1, array['Lego & building','Trains & vehicles','Sand & slime']::text[], 'Few words', array['Loud sudden noises','Crowds']::text[]);

with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values ('Farhan', 'Hebbal', 13.02857, 77.59947, 'Big fans of parks early in the morning before the crowds.', 'verified', true) returning id)
insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values
  ((select id from f), 'Kabir', 8, 4, 3, array['Lego & building','Puzzles','Music','Sand & slime']::text[], 'Non-speaking / uses AAC', array['Crowds']::text[]);

insert into spaces (name, host_name, neighbourhood, lat, lng, price_per_hour, capacity, description, noise_level, lighting, quiet_corner, fenced, sensory_tools, rating) values
  ('The Quiet Room at Sunbeam Therapy', 'Sunbeam Child Therapy Centre', 'Indiranagar', 12.9719, 77.6412, 900, 10, 'An occupational therapy room that''s free on evenings and weekends. Swings, crash mats, a ball pit and a dimmable light panel.', 1, 'adjustable', true, true, true, 4.9),
  ('Garden Studio, Koramangala', 'Anjali R.', 'Koramangala', 12.9352, 77.6245, 600, 12, 'A private fenced garden with a covered studio. Sandpit, water table and lots of shade. No other bookings at the same time.', 2, 'natural', true, true, false, 4.7),
  ('SensoryNest Play Lab', 'SensoryNest', 'HSR Layout', 12.9116, 77.6474, 1200, 15, 'Purpose-built sensory play space with a bubble tube, fibre-optic lights, a soft-play area and a calm-down tent.', 2, 'dim', true, true, true, 4.8),
  ('Community Hall B, Jayanagar', 'Jayanagar Residents'' Association', 'Jayanagar', 12.9308, 77.5838, 400, 25, 'A big, plain hall with mats and a piano. Echoes a little, so it''s better for kids who like to run around.', 4, 'natural', false, false, false, 4.2),
  ('Little Makers Art Room', 'Little Makers', 'Whitefield', 12.9698, 77.75, 700, 8, 'A calm art studio with washable everything. Clay, paints and a big window seat for a break.', 2, 'natural', true, false, true, 4.6),
  ('Rooftop Garden, Malleshwaram', 'Suresh & Family', 'Malleshwaram', 13.0035, 77.571, 500, 10, 'A shaded rooftop with high railings, potted plants, a swing seat and a view of the trees. Best in the mornings.', 1, 'natural', true, true, false, 4.5),
  ('Splash & Calm Pool Room', 'AquaKids Swim School', 'JP Nagar', 12.9063, 77.5857, 1500, 8, 'A warm, shallow indoor pool booked privately. Lifeguard included. Lights can be dimmed and music turned off.', 3, 'adjustable', false, true, true, 4.8),
  ('Lego Library Corner', 'BrickHouse Café', 'Hebbal', 13.0358, 77.597, 450, 6, 'A back room at a quiet café with thousands of Lego bricks, beanbags and a door that closes.', 2, 'dim', true, false, true, 4.4),
  ('Trampoline Park Private Hour', 'BounceZone', 'Marathahalli', 12.9591, 77.6974, 2000, 20, 'The whole trampoline park, just for your group, before opening. Music off on request. Energetic and fun.', 5, 'natural', false, true, false, 4.3),
  ('Story Room at Pages Library', 'Pages Community Library', 'BTM Layout', 12.9166, 77.6101, 350, 12, 'A carpeted reading room with cushions, puppets and a small stage. Very quiet building.', 1, 'adjustable', true, false, false, 4.6);
