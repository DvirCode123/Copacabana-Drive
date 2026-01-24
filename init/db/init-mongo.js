db = db.getSiblingDB('driveDB');

db.createCollection('users');
db.createCollection('files');
db.createCollection('permissions');