require('dotenv').config();
const PORT = process.env.PORT || 3000;

const logger = require('./utils/logger');

const express = require('express');
const app = express();
const path = require('path');

const cors = require('cors');
app.use(express.static(path.join(__dirname, 'Frontend')));
const db = require('./utils/db-connection');

const signupRouter = require('./router/userRouter');
const expenseRouter = require('./router/expenseRouter');
const orderRouter = require('./router/orderRouter');
const premiumRouter = require('./router/premiumRouter');
const aiRouter = require('./router/aiRouter');
const passwordRouter = require('./router/passwordRouter');
const downloadRouter = require('./router/downloadRouter');

app.use(express.json());

app.use(cors());

require('./models');

app.use('/users', signupRouter);

app.use('/expenses', expenseRouter);

app.use('/orders', orderRouter);

app.use('/premium', premiumRouter);

app.use('/ai', aiRouter);

app.use('/password', passwordRouter);

app.use('/download', downloadRouter);

db.sync()
    .then(() => {
        app.listen(PORT, () => {
            logger.info(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        logger.error('Database synchronization failed', {
            message: error.message,
            stack: error.stack
        });
    });
    // Testing Jenkins automatic build
