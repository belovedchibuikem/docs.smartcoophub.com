import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'SmartCoopHub',
  description:
    'Official help center for SmartCoopHub — member, cooperative administrator, and affiliate documentation.',
  lang: 'en-US',
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', href: '/smartcoophub-logo.png' }],
    ['meta', { name: 'theme-color', content: '#f5a623' }],
    [
      'meta',
      {
        name: 'description',
        content:
          'Step-by-step guides for SmartCoopHub members, cooperative staff, and affiliate partners.',
      },
    ],
  ],
  srcExclude: [
    'README.md',
    'DEPLOY.md',
    '**/FIGMA*.md',
    '**/figma*.md',
    '**/BACKEND*.md',
    '**/MOBILE*.md',
    '**/LOAN_MODULE*.md',
    '**/COOPERATIVE_REQUIREMENTS*.md',
    '**/SECURITY*.md',
    '**/DIVIDEND_ROUNDING*.md',
    '**/target_contribution*.md',
    '**/transaction_statement*.md',
    '**/smart_lockup*.md',
  ],
  themeConfig: {
    logo: '/smartcoophub-logo.png',
    siteTitle: 'SmartCoopHub Docs',
    appearance: 'dark',
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Members', link: '/member/' },
      { text: 'Cooperatives', link: '/cooperative/' },
      { text: 'Affiliates', link: '/affiliate/' },
      {
        text: 'Website',
        link: 'https://smartcoophub.com',
      },
    ],
    sidebar: {
      '/member/': [
        {
          text: 'Member Area',
          items: [
            { text: 'Overview', link: '/member/' },
            { text: 'Getting started', link: '/member/getting-started' },
          ],
        },
        {
          text: 'Account',
          items: [
            { text: 'Profile', link: '/member/account/profile' },
            {
              text: 'KYC and verification',
              link: '/member/account/kyc-and-verification',
            },
            { text: 'Security', link: '/member/account/security' },
            { text: 'Notifications', link: '/member/account/notifications' },
          ],
        },
        {
          text: 'Cooperative membership',
          items: [
            { text: 'Joining', link: '/member/cooperative-membership/joining' },
            {
              text: 'Membership status',
              link: '/member/cooperative-membership/membership-status',
            },
            { text: 'Leaving', link: '/member/cooperative-membership/leaving' },
          ],
        },
        {
          text: 'Services',
          items: [
            { text: 'Contributions', link: '/member/services/contributions' },
            { text: 'Loans', link: '/member/services/loans' },
            { text: 'Lock Up Fund (FDR)', link: '/member/services/fdr' },
            { text: 'Profit Deposit (DPS)', link: '/member/services/dps' },
            { text: 'Esusu', link: '/member/services/esusu' },
            {
              text: 'Smart Rotational',
              link: '/member/services/smart-rotational',
            },
            { text: 'Smart Target', link: '/member/services/target' },
            { text: 'Transfers', link: '/member/services/transfers' },
            { text: 'Subscriptions', link: '/member/services/subscriptions' },
            { text: 'Dividends', link: '/member/services/dividends' },
            { text: 'Shares and NAV', link: '/member/services/shares-and-nav' },
            { text: 'Referrals', link: '/member/services/referrals' },
          ],
        },
        {
          text: 'Transactions',
          items: [
            { text: 'Overview', link: '/member/transactions/overview' },
            {
              text: 'Making a payment',
              link: '/member/transactions/making-a-payment',
            },
            { text: 'Withdrawals', link: '/member/transactions/withdrawals' },
            {
              text: 'Transaction history',
              link: '/member/transactions/transaction-history',
            },
            { text: 'Account statements', link: '/member/statements' },
          ],
        },
      ],
      '/cooperative/': [
        {
          text: 'Cooperative Area',
          items: [
            { text: 'Overview', link: '/cooperative/' },
            { text: 'Onboarding', link: '/cooperative/onboarding' },
            { text: 'Dashboard', link: '/cooperative/dashboard' },
          ],
        },
        {
          text: 'Member management',
          items: [
            {
              text: 'Viewing members',
              link: '/cooperative/member-management/viewing-members',
            },
            {
              text: 'Approving applications',
              link: '/cooperative/member-management/approving-applications',
            },
            {
              text: 'Suspending members',
              link: '/cooperative/member-management/suspending-members',
            },
            {
              text: 'Imports and migration',
              link: '/cooperative/member-management/imports-and-migration',
            },
            {
              text: 'Bulk operations',
              link: '/cooperative/member-management/bulk-operations',
            },
          ],
        },
        {
          text: 'Financial management',
          items: [
            { text: 'Product plans', link: '/cooperative/financial-management/plans' },
            {
              text: 'Contributions',
              link: '/cooperative/financial-management/contributions',
            },
            { text: 'Loans', link: '/cooperative/financial-management/loans' },
            {
              text: 'Deposits and withdrawals',
              link: '/cooperative/financial-management/deposits-and-withdrawals',
            },
            {
              text: 'Transfers',
              link: '/cooperative/financial-management/transfers',
            },
            {
              text: 'DPS and FDR',
              link: '/cooperative/financial-management/dps-and-fdr',
            },
            {
              text: 'NAV and shares',
              link: '/cooperative/financial-management/nav-and-shares',
            },
            {
              text: 'Dividends',
              link: '/cooperative/financial-management/dividends',
            },
            { text: 'Reports', link: '/cooperative/financial-management/reports' },
          ],
        },
        {
          text: 'Settings',
          items: [
            {
              text: 'Cooperative profile',
              link: '/cooperative/settings/cooperative-profile',
            },
            {
              text: 'Staff management',
              link: '/cooperative/settings/staff-management',
            },
            {
              text: 'Roles and permissions',
              link: '/cooperative/settings/roles-and-permissions',
            },
            { text: 'Integrations', link: '/cooperative/settings/integrations' },
          ],
        },
        {
          text: 'Communications',
          items: [
            {
              text: 'Announcements',
              link: '/cooperative/communications/announcements',
            },
          ],
        },
        { text: 'Support', link: '/cooperative/support' },
      ],
      '/affiliate/': [
        {
          text: 'Affiliate Area',
          items: [
            { text: 'Overview', link: '/affiliate/' },
            { text: 'Getting started', link: '/affiliate/getting-started' },
          ],
        },
        {
          text: 'Account',
          items: [
            { text: 'Profile', link: '/affiliate/account/profile' },
            { text: 'Security', link: '/affiliate/account/security' },
            { text: 'Notifications', link: '/affiliate/account/notifications' },
            {
              text: 'Transactions and history',
              link: '/affiliate/account/transactions-and-history',
            },
          ],
        },
        {
          text: 'Referrals',
          items: [
            { text: 'Overview', link: '/affiliate/referrals/overview' },
            {
              text: 'Generating links',
              link: '/affiliate/referrals/generating-links',
            },
            { text: 'Sharing links', link: '/affiliate/referrals/sharing-links' },
            {
              text: 'Onboarding pipeline',
              link: '/affiliate/referrals/onboarding-pipeline',
            },
            {
              text: 'Tracking referrals',
              link: '/affiliate/referrals/tracking-referrals',
            },
            { text: 'Renewals', link: '/affiliate/referrals/renewals' },
          ],
        },
        {
          text: 'Commissions',
          items: [
            { text: 'Overview', link: '/affiliate/commissions/overview' },
            {
              text: 'Commission history',
              link: '/affiliate/commissions/commission-history',
            },
            {
              text: 'Understanding statuses',
              link: '/affiliate/commissions/understanding-statuses',
            },
          ],
        },
        {
          text: 'Payouts',
          items: [
            {
              text: 'Requesting a payout',
              link: '/affiliate/payouts/requesting-a-payout',
            },
            { text: 'Payout methods', link: '/affiliate/payouts/payout-methods' },
            { text: 'Payout history', link: '/affiliate/payouts/payout-history' },
          ],
        },
        {
          text: 'Performance',
          items: [
            { text: 'Dashboard', link: '/affiliate/performance/dashboard' },
            { text: 'Reports', link: '/affiliate/performance/reports' },
          ],
        },
        { text: 'Support', link: '/affiliate/support' },
      ],
    },
    socialLinks: [],
    footer: {
      message:
        'Official SmartCoopHub documentation · support@smartcoophub.com · +234 708 308 5821',
      copyright: 'Copyright © SmartCoopHub. All rights reserved.',
    },
    search: { provider: 'local' },
    docFooter: {
      prev: 'Previous page',
      next: 'Next page',
    },
  },
})
