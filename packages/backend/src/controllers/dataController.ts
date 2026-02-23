import { Request, Response } from 'express';
import AppContent from '../models/AppContent';
import SupportRequest from '../models/SupportRequest';
import mongoose from 'mongoose';

export const getContent = async (req: Request, res: Response) => {
    try {
        const { type } = req.params;
        const content = await AppContent.find({ type, isActive: true });
        res.json({ content });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching content' });
    }
};

export const getArticles = async (req: Request, res: Response) => {
    try {
        const articles = await AppContent.find({ type: 'article', isActive: true });
        res.json(articles);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching articles' });
    }
};

export const getArticleById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const article = await AppContent.findById(id);

        if (article) {
            res.json(article);
        } else {
            res.status(404).json({ message: 'Article not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error fetching article' });
    }
};

export const getSupportFaqs = async (req: Request, res: Response) => {
    try {
        const faqs = await AppContent.find({ type: 'faq', isActive: true });
        res.json(faqs);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching FAQs' });
    }
};

export const getHelpCenterData = async (req: Request, res: Response) => {
    try {
        const data = await AppContent.find({ type: 'help_center', isActive: true });
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching Help Center data' });
    }
};

export const submitChatMessage = async (req: Request, res: Response) => {
    try {
        const { userId, message, timestamp } = req.body;
        const newRequest = await SupportRequest.create({
            type: 'chat',
            userId: new mongoose.Types.ObjectId(userId),
            message,
            timestamp: timestamp || new Date(),
            status: 'pending'
        });
        res.json({ success: true, requestId: newRequest._id });
    } catch (error) {
        console.error('Submit chat error:', error);
        res.status(500).json({ message: 'Error submitting chat message' });
    }
};

export const submitEmailSupport = async (req: Request, res: Response) => {
    try {
        const { userId, subject, body, timestamp } = req.body;
        const newRequest = await SupportRequest.create({
            type: 'email',
            userId: new mongoose.Types.ObjectId(userId),
            subject,
            body,
            timestamp: timestamp || new Date(),
            status: 'pending'
        });
        res.json({ success: true, requestId: newRequest._id });
    } catch (error) {
        res.status(500).json({ message: 'Error submitting email support' });
    }
};

export const submitSafetyReport = async (req: Request, res: Response) => {
    try {
        const { userId, issueType, description, timestamp } = req.body;
        const newRequest = await SupportRequest.create({
            type: 'safety',
            userId: new mongoose.Types.ObjectId(userId),
            issueType,
            description,
            timestamp: timestamp || new Date(),
            status: 'urgent',
            priority: 'high'
        });
        res.json({ success: true, requestId: newRequest._id, message: 'Safety report submitted. Our team will contact you shortly.' });
    } catch (error) {
        res.status(500).json({ message: 'Error submitting safety report' });
    }
};

