import { UserProfile } from '../types';
import { availableInvestigators, currentUser } from '../data/mockData';

/**
 * Extracts 2-letter uppercase initials from a user's name or fallback email.
 * Handles titles like "Special Agent", "Officer", etc.
 */
export function getUserInitials(name?: string, email?: string): string {
  if (!name || !name.trim()) {
    if (email && email.trim()) {
      const emailUser = email.split('@')[0].replace(/[^a-zA-Z]/g, '');
      return emailUser.slice(0, 2).toUpperCase() || 'AG';
    }
    return 'AG';
  }

  const trimmed = name.trim();

  // Strip common honorifics/prefixes if followed by other words
  const stripped = trimmed.replace(
    /^(Special\s+Agent|Special\s+Officer|Agent|Officer|Inspector|Detective|Analyst|Director|Dr\.|Mr\.|Ms\.|Mrs\.)\s+/i,
    ''
  ).trim();

  const target = stripped || trimmed;
  // Split words by whitespace, dot, or hyphen
  const parts = target
    .split(/[\s._-]+/)
    .map(p => p.replace(/[^a-zA-Z0-9]/g, ''))
    .filter(p => p.length > 0);

  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  if (parts.length === 1) {
    const single = parts[0];
    if (single.length >= 2) {
      return single.slice(0, 2).toUpperCase();
    }
    return single.toUpperCase();
  }

  return 'AG';
}

/**
 * Cleans and derives a proper display name from an input string (name, username, or email).
 */
export function deriveNameFromInput(input?: string): string {
  if (!input || !input.trim()) return 'Special Agent';
  
  const trimmed = input.trim();
  
  // If it's an email, extract the local-part
  let raw = trimmed;
  if (raw.includes('@')) {
    raw = raw.split('@')[0];
  }
  
  // Replace delimiters with spaces
  const words = raw
    .replace(/[._-]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
    
  if (words.length === 0) return 'Special Agent';
  
  // Capitalize each word
  const capitalized = words
    .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
    
  return capitalized;
}

/**
 * Resolves a UserProfile from user input name/email, matching preset investigators or generating a fresh profile.
 */
export function resolveUserProfile(nameInput?: string, emailInput?: string): UserProfile {
  const cleanName = (nameInput || '').trim();
  const cleanEmail = (emailInput || '').trim();

  // Check for exact match in available investigators
  const matched = availableInvestigators.find(inv => 
    (cleanEmail && inv.email.toLowerCase() === cleanEmail.toLowerCase()) ||
    (cleanName && inv.name.toLowerCase() === cleanName.toLowerCase())
  );

  if (matched && (!cleanName || matched.name.toLowerCase() === cleanName.toLowerCase())) {
    return {
      ...matched,
      name: cleanName || matched.name,
      email: cleanEmail || matched.email
    };
  }

  const derivedName = cleanName || deriveNameFromInput(cleanEmail) || currentUser.name;
  const derivedEmail = cleanEmail || (cleanName ? `${cleanName.toLowerCase().replace(/[^a-z0-9]/g, '.')}@fincen.gov` : currentUser.email);
  const initials = getUserInitials(derivedName, derivedEmail);

  return {
    name: derivedName,
    email: derivedEmail,
    badgeId: matched?.badgeId || `${initials}-${Math.floor(1000 + Math.random() * 9000)}-FORENSIC`,
    agency: matched?.agency || 'Financial Crimes Enforcement Network (FinCEN)',
    clearanceLevel: matched?.clearanceLevel || 'Top Secret // SCI / 18 U.S.C. 1030 Authorized',
  };
}

