const Expense = require('../models/expense');
const SignUp = require('../models/signup');
const { uploadFile } = require('../services/s3Services');
const logger = require('../utils/logger');
const DownloadHistory = require('../models/downloadHistory');

const downloadExpenses = async (req, res) => {
    try {
        // Check premium status
        const user = await SignUp.findByPk(req.user.id);

        if (!user || !user.isPremium) {
            return res.status(401).json({
                message: "Only premium users can download expenses"
            });
        }

        // Fetch user's expenses
        const expenses = await Expense.findAll({
            where: {
                signupTableId: req.user.id
            }
        });

        // Convert expenses into CSV
        const headers = ['Amount', 'Description', 'Category', 'Note'];

        const escapeCSV = (value) => {
            const text = String(value ?? '');
            return `"${text.replace(/"/g, '""')}"`;
        };

        const rows = expenses.map(expense => [
            expense.expenseAmount,
            expense.Description,
            expense.Category,
            expense.note
        ].map(escapeCSV).join(','));

        const csvContent = [
            headers.join(','),
            ...rows
        ].join('\n');

        const reportName = `expense-report-${Date.now()}.csv`;

        const fileKey = `expenses/${req.user.id}/${reportName}`;

        const fileUrl = await uploadFile(fileKey, csvContent);

        await DownloadHistory.create({
            fileName: reportName,
            fileKey: fileKey,
            signupTableId: req.user.id
        });

        console.log('Download history saved');

        console.log('Sending response');

        res.status(200).json({
            message: "Expense file generated successfully",
            fileUrl: fileUrl
        });

    } catch (error) {
        logger.error('Error downloading expenses', {
            message: error.message,
            stack: error.stack
        });

        res.status(500).json({
            message: error.message
        });
    }
};

const getDownloadHistory = async (req, res) => {
    try {
        const history = await DownloadHistory.findAll({
            where: {
                signupTableId: req.user.id
            },
            order: [['createdAt', 'DESC']]
        });

        res.status(200).json({
            history: history
        });

    } catch (error) {
        logger.error('Error fetching download history', {
            message: error.message,
            stack: error.stack
        });

        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { downloadExpenses, getDownloadHistory};