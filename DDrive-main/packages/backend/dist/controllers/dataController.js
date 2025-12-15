"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.submitSafetyReport = exports.submitEmailSupport = exports.submitChatMessage = exports.getHelpCenterData = exports.getSupportFaqs = exports.getArticleById = exports.getArticles = exports.getContent = void 0;
const jsonStore_1 = require("../utils/jsonStore");
const contentStore = new jsonStore_1.JsonStore('content.json');
const articlesStore = new jsonStore_1.JsonStore('articles.json');
const supportStore = new jsonStore_1.JsonStore('support.json');
const getContent = async (req, res) => {
    try {
        const { type } = req.params;
        const allContent = await contentStore.read();
        if (allContent[type]) {
            res.json({ content: allContent[type] });
        }
        else {
            res.status(404).json({ message: 'Content not found' });
        }
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching content' });
    }
};
exports.getContent = getContent;
const getArticles = async (req, res) => {
    try {
        const articles = await articlesStore.read();
        res.json(articles);
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching articles' });
    }
};
exports.getArticles = getArticles;
const getArticleById = async (req, res) => {
    try {
        const { id } = req.params;
        const articles = await articlesStore.read();
        const article = articles.find((a) => a.id === id);
        if (article) {
            res.json(article);
        }
        else {
            res.status(404).json({ message: 'Article not found' });
        }
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching article' });
    }
};
exports.getArticleById = getArticleById;
const getSupportFaqs = async (req, res) => {
    try {
        const faqs = await supportStore.read();
        res.json(faqs);
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching FAQs' });
    }
};
exports.getSupportFaqs = getSupportFaqs;
const helpStore = new jsonStore_1.JsonStore('help_center.json');
const supportRequestsStore = new jsonStore_1.JsonStore('support_requests.json');
const getHelpCenterData = async (req, res) => {
    try {
        const data = await helpStore.read();
        res.json(data);
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching Help Center data' });
    }
};
exports.getHelpCenterData = getHelpCenterData;
const submitChatMessage = async (req, res) => {
    try {
        const { userId, message, timestamp } = req.body;
        const requests = await supportRequestsStore.read();
        const newRequest = {
            id: `chat-${Date.now()}`,
            type: 'chat',
            userId,
            message,
            timestamp: timestamp || new Date().toISOString(),
            status: 'pending'
        };
        requests.push(newRequest);
        await supportRequestsStore.write(requests);
        res.json({ success: true, requestId: newRequest.id });
    }
    catch (error) {
        res.status(500).json({ message: 'Error submitting chat message' });
    }
};
exports.submitChatMessage = submitChatMessage;
const submitEmailSupport = async (req, res) => {
    try {
        const { userId, subject, body, timestamp } = req.body;
        const requests = await supportRequestsStore.read();
        const newRequest = {
            id: `email-${Date.now()}`,
            type: 'email',
            userId,
            subject,
            body,
            timestamp: timestamp || new Date().toISOString(),
            status: 'pending'
        };
        requests.push(newRequest);
        await supportRequestsStore.write(requests);
        res.json({ success: true, requestId: newRequest.id });
    }
    catch (error) {
        res.status(500).json({ message: 'Error submitting email support' });
    }
};
exports.submitEmailSupport = submitEmailSupport;
const submitSafetyReport = async (req, res) => {
    try {
        const { userId, issueType, description, timestamp } = req.body;
        const requests = await supportRequestsStore.read();
        const newRequest = {
            id: `safety-${Date.now()}`,
            type: 'safety',
            userId,
            issueType,
            description,
            timestamp: timestamp || new Date().toISOString(),
            status: 'urgent',
            priority: 'high'
        };
        requests.push(newRequest);
        await supportRequestsStore.write(requests);
        res.json({ success: true, requestId: newRequest.id, message: 'Safety report submitted. Our team will contact you shortly.' });
    }
    catch (error) {
        res.status(500).json({ message: 'Error submitting safety report' });
    }
};
exports.submitSafetyReport = submitSafetyReport;
