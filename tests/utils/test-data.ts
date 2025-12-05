/**
 * Test Data and Constants
 */

import path from 'path';

export const TEST_FILES = {
  resume: {
    name: 'MJ College Resume.pdf',
    path: path.resolve(__dirname, '../../test_files/MJ College Resume.pdf'),
    type: 'Document',
    expectedContent: ['MJ', 'College', 'Resume'],
  },
  schedule: {
    name: 'FALL 2025_Schedule.xlsx',
    path: path.resolve(__dirname, '../../test_files/FALL 2025_Schedule.xlsx'),
    type: 'Spreadsheet',
    expectedContent: ['FALL', '2025', 'Schedule'],
  },
  report: {
    name: 'Francis - Weekly Report- June  16-20.pptx',
    path: path.resolve(__dirname, '../../test_files/Francis - Weekly Report- June  16-20.pptx'),
    type: 'Presentation',
    expectedContent: ['Francis', 'Weekly Report', 'June'],
  },
};

export const TEST_DATA = {
  calendar: {
    event: {
      title: 'Test Event - Automated',
      location: 'Test Location',
      description: 'This is a test event created by automated tests',
    },
  },
  workspace: {
    personal: {
      name: `Test Personal Workspace ${Date.now()}`,
      description: 'Automated test personal workspace',
    },
    team: {
      name: `Test Team Workspace ${Date.now()}`,
      description: 'Automated test team workspace',
    },
  },
  chat: {
    testMessage: 'Hello, this is a test message',
    documentQuestion: 'What is this document about?',
  },
  form: {
    title: `Test Form ${Date.now()}`,
  },
  link: {
    name: `Test Link ${Date.now()}`,
    description: 'Automated test upload link',
  },
};

export const TIMEOUTS = {
  short: 5000,
  medium: 10000,
  long: 30000,
  upload: 60000,
};

