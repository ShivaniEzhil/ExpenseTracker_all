const { DataTypes } = require('sequelize');
const sequelize = require('../utils/db-connection');

const DownloadHistory = sequelize.define('downloadHistory', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },

    fileName: {
        type: DataTypes.STRING,
        allowNull: false
    },

    fileKey: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

module.exports = DownloadHistory;
