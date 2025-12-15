import { Request, Response } from 'express';
import { JsonStore } from '../utils/jsonStore';

const contentStore = new JsonStore<any>('content.json');
const articlesStore = new JsonStore<any[]>('articles.json');
const supportStore = new JsonStore<any>('support.json');

export const getContent = async (req: Request, res: Response) => {
    try {
        const { type } = req.params;
        const allContent: any = await contentStore.read();

        if (allContent[type]) {
            res.json({ content: allContent[type] });
        } else {
            res.status(404).json({ message: 'Content not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error fetching content' });
    }
};

export const getArticles = async (req: Request, res: Response) => {
    try {
        const articles = await articlesStore.read();
        res.json(articles);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching articles' });
    }
};

export const getArticleById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const articles = await articlesStore.read();
        const article = articles.find((a: any) => a.id === id);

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
        const faqs = await supportStore.read();
        res.json(faqs);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching FAQs' });
    }
};

const helpStore = new JsonStore<any>('help_center.json');
const supportRequestsStore = new JsonStore<any>('support_requests.json');

export const getHelpCenterData = async (req: Request, res: Response) => {
    try {
        const data = await helpStore.read();
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching Help Center data' });
    }
};

export const submitChatMessage = async (req: Request, res: Response) => {
    try {
        const { userId, message, timestamp } = req.body;
        const requests: any = await supportRequestsStore.read();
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
    } catch (error) {
        res.status(500).json({ message: 'Error submitting chat message' });
    }
};

export const submitEmailSupport = async (req: Request, res: Response) => {
    try {
        const { userId, subject, body, timestamp } = req.body;
        const requests: any = await supportRequestsStore.read();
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
    } catch (error) {
        res.status(500).json({ message: 'Error submitting email support' });
    }
};

export const submitSafetyReport = async (req: Request, res: Response) => {
    try {
        const { userId, issueType, description, timestamp } = req.body;
        const requests: any = await supportRequestsStore.read();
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
    } catch (error) {
        res.status(500).json({ message: 'Error submitting safety report' });
    }
};
