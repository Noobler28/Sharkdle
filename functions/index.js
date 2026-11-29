"use strict";

const {initializeApp} = require('firebase-admin/app');
const {getFirestore} = require('firebase-admin/firestore');
const {onDocumentCreated} = require('firebase-functions/v2/firestore');
const {processRound} = require('./fair-play-detector.cjs');

initializeApp();

const {getAuth} = require('firebase-admin/auth');
const {onCall, HttpsError} = require('firebase-functions/v2/https');
const {listAccounts} = require('./account-directory.cjs');
exports.adminListAccounts = onCall({maxInstances: 3, memory: '256MiB'}, async request => {
    if (!request.auth?.token.email_verified || ![
        'ETPtQC0VA2NiSnX67rS2P2ma2tC2', 'gOcPqOuyPJRWisE4dxvFkGTOl5g2'
    ].includes(request.auth.uid)) throw new HttpsError('permission-denied', 'Developer access required.');
    const token = request.data?.pageToken;
    if (token != null && (typeof token !== 'string' || token.length > 2048)) {
        throw new HttpsError('invalid-argument', 'Invalid page token.');
    }
    return listAccounts(getAuth(), getFirestore(), token);
});

exports.reviewFairPlayRound = onDocumentCreated({
    document: 'fairPlayPlayers/{uid}/rounds/{roundId}',
    retry: true,
    maxInstances: 5,
    memory: '256MiB'
}, async event => {
    if (!event.data) return;
    await processRound(getFirestore(), event.params.uid);
});
