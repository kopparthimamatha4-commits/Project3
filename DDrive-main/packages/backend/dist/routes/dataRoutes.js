"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dataController_1 = require("../controllers/dataController");
const router = express_1.default.Router();
// Content (Privacy, Terms, About)
// Usage: /api/data/content/privacy
router.get('/content/:type', dataController_1.getContent);
// Articles (Blog)
router.get('/articles', dataController_1.getArticles);
router.get('/articles/:id', dataController_1.getArticleById);
// Support (FAQs)
router.get('/support/faqs', dataController_1.getSupportFaqs);
// Help Center
router.get('/help', dataController_1.getHelpCenterData);
// Help Center Submissions
router.post('/help/chat', dataController_1.submitChatMessage);
router.post('/help/email', dataController_1.submitEmailSupport);
router.post('/help/safety', dataController_1.submitSafetyReport);
exports.default = router;
