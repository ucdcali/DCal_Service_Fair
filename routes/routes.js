import express from 'express';
import ServiceProject from '../models/ServiceProject.js';

export const router = express.Router();

// Redirect home -> gallery
router.get('/', (req, res) => {
  res.redirect('/service-projects');
});

// Gallery index
// Optional query params:
//  - q (search by name)
//  - category
//  - sort (featured|az|newest)
router.get('/service-projects', async (req, res, next) => {
  try {
    const q = (req.query.q || '').trim();
    const category = (req.query.category || '').trim();
    const sort = (req.query.sort || 'featured').trim();

    const filter = {};
    if (q) {
      filter.name = { $regex: q, $options: 'i' };
    }
    if (category && category !== 'All categories') {
      filter.category = category;
    }

    let sortObj = { createdAt: -1 }; // default "featured"
    if (sort === 'az') sortObj = { name: 1 };
    if (sort === 'newest') sortObj = { createdAt: -1 };

    const projects = await ServiceProject.find(filter).sort(sortObj);

    res.render('index', {
      projects,
      q,
      category,
      sort
    });
  } catch (err) {
    next(err);
  }
});

// Details page
router.get('/service-projects/:id', async (req, res, next) => {
  try {
    const project = await ServiceProject.findById(req.params.id);
    if (!project) return res.redirect('/service-projects');

    // Sidebar: show a few other projects
    const moreProjects = await ServiceProject.find({ _id: { $ne: project._id } })
      .sort({ createdAt: -1 })
      .limit(6);

    res.render('show', { project, moreProjects });
  } catch (err) {
    next(err);
  }
});

// OPTIONAL: Seed demo data (use once, then delete/disable if you want)
// router.get('/seed', async (req, res, next) => {
//   try {
//     await ServiceProject.deleteMany({});

//     await ServiceProject.insertMany([
//       {
//         name: 'Pasadena Park Clean-Up',
//         tagline: 'Weekend cleanups + community education.',
//         category: 'Environment',
//         description:
//           'This service project focuses on improving local parks through weekend clean-ups, community outreach, and sustainability education.',
//         tableNumber: 12,
//         timeLabel: '10:30–12:00',
//         locationLabel: 'Gym Courtyard',
//         themeClass: 't1'
//       },
//       {
//         name: 'After-School Tutoring Network',
//         tagline: 'Peer tutoring for local middle school students.',
//         category: 'Education',
//         description:
//           'Volunteers support students with homework, study habits, and confidence-building in core subjects.',
//         tableNumber: 7,
//         timeLabel: 'All Period',
//         locationLabel: 'Library Steps',
//         themeClass: 't2'
//       },
//       {
//         name: 'Hygiene Kit Drive',
//         tagline: 'Assembling kits for community distribution.',
//         category: 'Community',
//         description:
//           'Participants collect supplies and assemble hygiene kits for local partner organizations.',
//         tableNumber: 3,
//         timeLabel: '11:00–12:00',
//         locationLabel: 'Main Hall',
//         themeClass: 't3'
//       },
//       {
//         name: 'Meals for Neighbors',
//         tagline: 'Meal prep and delivery for seniors.',
//         category: 'Health & Wellness',
//         description:
//           'Organize meal prep events and coordinate delivery support for seniors in the community.',
//         tableNumber: 15,
//         timeLabel: '10:15–11:15',
//         locationLabel: 'Dining Patio',
//         themeClass: 't4'
//       },
//       {
//         name: 'Pet Pantry Partners',
//         tagline: 'Food + supplies support for pet owners.',
//         category: 'Animal Welfare',
//         description:
//           'Collect and distribute pet food and supplies to community members in need.',
//         tableNumber: 9,
//         timeLabel: 'All Period',
//         locationLabel: 'Quad',
//         themeClass: 't5'
//       },
//       {
//         name: 'Campus Compost Crew',
//         tagline: 'Reduce waste through composting systems.',
//         category: 'Environment',
//         description:
//           'Track cafeteria waste, improve compost systems, and educate the community about sustainability.',
//         tableNumber: 2,
//         timeLabel: '10:45–12:00',
//         locationLabel: 'Science Courtyard',
//         themeClass: 't6'
//       }
//     ]);

//     res.redirect('/service-projects');
//   } catch (err) {
//     next(err);
//   }
// });
