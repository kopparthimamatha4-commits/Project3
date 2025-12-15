import express from 'express';
import { getContent, getArticles, getArticleById, getSupportFaqs, getHelpCenterData, submitChatMessage, submitEmailSupport, submitSafetyReport } from '../controllers/dataController';

const router = express.Router();

// Content (Privacy, Terms, About)
// Usage: /api/data/content/privacy
router.get('/content/:type', getContent);

// Articles (Blog)
router.get('/articles', getArticles);
router.get('/articles/:id', getArticleById);

// Support (FAQs)
router.get('/support/faqs', getSupportFaqs);

// Help Center
router.get('/help', getHelpCenterData);

// Help Center Submissions
router.post('/help/chat', submitChatMessage);
router.post('/help/email', submitEmailSupport);
router.post('/help/safety', submitSafetyReport);

export default router;
