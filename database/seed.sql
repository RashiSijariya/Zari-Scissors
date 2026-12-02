INSERT INTO faq_items (id, question, answer, keywords) VALUES
('FAQ-01', 'Where are you located and what are your timings?',
 'Zari & Scissors is located in Limbodhi, Indore. We are open Tuesday to Sunday from 10:30 AM to 8:30 PM (closed Mondays, except prior bridal bookings).',
 'location,address,limbodhi,indore,timing,timings,hours,open,closed'),
('FAQ-02', 'How can I reach the front desk directly?',
 'You can call or WhatsApp our front desk directly at +91 93404 08903, or leave your details here for an instant callback.',
 'phone,number,call,whatsapp,contact,reach,desk'),
('FAQ-03', 'How much is a haircut and blow-dry?',
 'A precision haircut with wash and signature blow-dry is ₹799 with stylist Kabir and ₹1,199 with Creative Director Aarti (inclusive of GST).',
 'haircut,cut,trim,blowdry,blow,dry,aarti,kabir'),
('FAQ-04', 'What are your hair colour and balayage prices?',
 'Ammonia-free global hair colour starts at ₹3,499, root touch-up is ₹1,899, and hand-painted Balayage starts at ₹5,999.',
 'colour,color,balayage,highlights,root,touchup,grey'),
('FAQ-05', 'Do you offer Keratin or Hair Botox treatments?',
 'Formaldehyde-free Keratin and Hair Botox treatments start at ₹4,500 for shoulder-length hair up to ₹7,999 for waist-length hair.',
 'keratin,botox,smooth,smoothing,frizz,straightening'),
('FAQ-06', 'Do you offer bridal makeup packages and trials?',
 'HD Bridal Makeup is ₹14,999 and Airbrush Bridal Makeup is ₹21,999 by Meera. Paid bridal trials are ₹2,500, redeemable against final booking.',
 'bridal,bride,makeup,hd,airbrush,wedding,trial,meera');

INSERT INTO lead_records (caller_name, caller_phone, requested_service, preferred_slot, consent_given, status) VALUES
('Aarohi Deshmukh', '+91 98261 11204', 'Airbrush Bridal Makeup', '12 Dec • 11:00 AM', TRUE, 'BOOKED'),
('Rohan Malhotra', '+91 97550 88319', 'Haircut & Styling (Kabir)', 'Tomorrow • 5:30 PM', TRUE, 'CONTACTED'),
('Sneha Patwardhan', '+91 99812 44092', 'Keratin Treatment', 'Saturday • 2:00 PM', TRUE, 'NEW');
