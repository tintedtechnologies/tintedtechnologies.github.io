import test from 'node:test';
import assert from 'node:assert/strict';
import { validateProposalForm } from './contactValidation.js';

const validProposal = {
  name: 'Morgan Lee',
  email: 'morgan@example.com',
  company: 'Example Company',
  teamSize: '12',
  workshopOfInterest: '',
  budgetRange: '',
  message: '',
};

test('proposal form accepts required details with optional answers blank', () => {
  const result = validateProposalForm(validProposal);

  assert.equal(result.error, undefined);
  assert.equal(result.values.message, '');
  assert.equal(result.values.workshopOfInterest, '');
});

test('proposal form requires company and team size', () => {
  assert.match(validateProposalForm({ ...validProposal, company: '' }).error, /company/i);
  assert.match(validateProposalForm({ ...validProposal, teamSize: '' }).error, /team size/i);
});

test('proposal form trims and retains every answer', () => {
  const result = validateProposalForm({
    ...validProposal,
    company: ' Example Company ',
    teamSize: ' 12 ',
    workshopOfInterest: ' Copilot ',
    budgetRange: ' To be discussed ',
    message: ' Our team needs hands-on practice. ',
  });

  assert.deepEqual(result.values, {
    name: 'Morgan Lee',
    email: 'morgan@example.com',
    company: 'Example Company',
    teamSize: '12',
    workshopOfInterest: 'Copilot',
    budgetRange: 'To be discussed',
    message: 'Our team needs hands-on practice.',
  });
});
