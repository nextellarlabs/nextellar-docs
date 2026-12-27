/**
 * Sidebar Configuration
 *
 * Guides reorganised per issue #634 into three groups:
 *   (a) Product Guides     -- Nextellar-specific how-to content
 *   (c) Docs Contributing  -- docs-site infrastructure and process
 *
 * Off-topic files removed (category d):
 *   - cdn-cache-invalidation.mdx  (generic CDO/infra)
 *   - postcss-configuration.mdx   (generic PostCSS/Tailwind)
 *
 * Validation: scripts/validate-sidebar.cjs
 * Future additions → run validation script first:
 *   node scripts/validate-sidebar.cjs
 */
import React from 'react';
import {
  Component,
  Paintbrush,
  Rocket,
  Database,
  Zap,
  BookOpen,
  Plug,
  FileText,
} from 'lucide-react';

export type SidebarPage = {
  title: string;
  href?: string;
};

export type SidebarSection = {
  title: string;
  icon?: React.ReactNode;
  defaultOpen?: boolean;
  href?: string;
  pages?: SidebarPage[];
};

export const sidebarNav: SidebarSection[] = [
  // --------------------------------------------------------------------------
  // Getting Started
  // --------------------------------------------------------------------------
  {
    title: 'Getting Started',
    icon: <Rocket className="h-5 w-5" />,
    defaultOpen: true,
    pages: [
      { title: 'Introduction', href: '/docs/getting-started/introduction' },
      { title: 'Installation', href: '/docs/getting-started/installation' },
      { title: 'Quick Start', href: '/docs/getting-started/quick-start' },
      {
        title: 'Project Structure',
        href: '/docs/getting-started/project-structure',
      },
      {
        title: 'Contracts Quick Start',
        href: '/docs/getting-started/contracts-quick-start',
      },
      { title: 'Using JavaScript', href: '/docs/getting-started/javascript' },
      { title: 'FAQ', href: '/docs/getting-started/faq' },
    ],
  },

  // --------------------------------------------------------------------------
  // CLI
  // --------------------------------------------------------------------------
  {
    title: 'CLI',
    icon: <Zap className="h-5 w-5" />,
    defaultOpen: true,
    pages: [
      { title: 'Overview', href: '/docs/cli/overview' },
      { title: 'Config Command', href: '/docs/cli/config' },
      { title: 'Commands', href: '/docs/cli/commands' },
      { title: 'CLI Reference', href: '/docs/cli/reference' },
      { title: 'Cheat Sheet', href: '/docs/cli/cheat-sheet' },
      { title: 'Flags & Options', href: '/docs/cli/flags' },
      {
        title: 'Dev Container (--with-devcontainer)',
        href: '/docs/cli/devcontainer',
      },
      { title: 'PWA Overlay (--with-pwa)', href: '/docs/cli/pwa' },
      {
        title: 'Monorepo Workspaces (--workspace)',
        href: '/docs/cli/workspace',
      },
      { title: 'Scaffolding Templates', href: '/docs/cli/templates' },
      { title: 'Preview Templates', href: '/docs/cli/preview-templates' },
      { title: 'Template Comparison', href: '/docs/cli/template-comparison' },
      { title: 'JavaScript Default Template', href: '/docs/cli/js-template' },
      { title: 'JavaScript Minimal Template', href: '/docs/cli/js-minimal' },
      {
        title: 'Verified Template Matrix',
        href: '/docs/cli/verified-template-matrix',
      },
      { title: 'JavaScript DeFi Template', href: '/docs/cli/js-defi' },
      { title: 'Clean Build Artifacts', href: '/docs/cli/clean' },
      { title: 'Add Contract', href: '/docs/cli/add-contract' },
      {
        title: 'Environment Variables Reference',
        href: '/docs/cli/env-vars-reference',
      },
      {
        title: 'Exit Codes & CI Integration',
        href: '/docs/cli/exit-codes-and-ci',
      },
      { title: 'CLI Rate Limits', href: '/docs/cli/rate-limits' },
    ],
  },

  // --------------------------------------------------------------------------
  // (a) Product Guides — Nextellar-specific how-to content
  // --------------------------------------------------------------------------
  {
    title: 'Product Guides',
    icon: <BookOpen className="h-5 w-5" />,
    defaultOpen: true,
    pages: [
      { title: 'Contributing', href: '/docs/guides/contributing' },
      {
        title: 'Pull Request Template',
        href: '/docs/guides/pull-request-template',
      },
      { title: 'Docs Style Guide', href: '/docs/guides/style-guide' },
      {
        title: 'PostCSS Configuration',
        href: '/docs/guides/postcss-configuration',
      },
      {
        title: 'CDN and Cache Invalidation',
        href: '/docs/guides/cdn-cache-invalidation',
      },
      {
        title: 'CDN Caching for the Hooks Bundle',
        href: '/docs/guides/cdn-caching-hooks-bundle',
      },
      { title: 'Deployment', href: '/docs/guides/deployment' },
      {
        title: 'Production Deployment (Vercel + Cloud)',
        href: '/docs/guides/production-deployment-vercel-nextellar-cloud',
      },
      {
        title: 'Netlify Deployment Tips',
        href: '/docs/guides/netlify-deployment-tips',
      },
      {
        title: 'Observability & Analytics Pipeline',
        href: '/docs/guides/observability-analytics-guide',
      },
      { title: 'Lifecycle Tutorial', href: '/docs/guides/lifecycle-tutorial' },
      { title: 'Migration', href: '/docs/guides/migration' },
      {
        title: 'Adoption Guide - Nextellar in Existing Next.js Apps',
        href: '/docs/guides/adoption-migration-guide',
      },
      {
        title: 'Transaction Lifecycle',
        href: '/docs/guides/transaction-lifecycle',
      },
      {
        title: 'Transaction Lifecycle End-to-End',
        href: '/docs/guides/transaction-lifecycle-e2e',
      },
      {
        title: 'Debugging Failed Transactions',
        href: '/docs/guides/debugging-failed-transactions',
      },
      { title: 'Extending the CLI', href: '/docs/guides/extending-the-cli' },
      { title: 'Feature Flags', href: '/docs/guides/feature-flags' },
      { title: 'Testing', href: '/docs/guides/testing' },
      {
        title: 'Vitest Setup for Stellar dApps',
        href: '/docs/guides/vitest-stellar-dapp-setup',
      },
      {
        title: 'Unit Testing Stellar Hooks',
        href: '/docs/guides/testing-stellar-hooks',
      },
      {
        title: 'Testing Horizon & Soroban',
        href: '/docs/guides/testing-horizon-soroban',
      },
      {
        title: 'Local Horizon Integration Testing',
        href: '/docs/guides/local-horizon-integration-testing',
      },
      {
        title: 'Mocking Horizon in Tests',
        href: '/docs/guides/mocking-horizon-in-tests',
      },
      {
        title: 'Running a Local Horizon',
        href: '/docs/guides/running-local-horizon',
      },
      {
        title: 'Docker Compose for Local Stellar Development',
        href: '/docs/guides/docker-compose-stellar-local',
      },
      {
        title: 'Local Futurenet Setup',
        href: '/docs/guides/local-futurenet-setup',
      },
      {
        title: 'Stellar Quickstart Image Usage',
        href: '/docs/guides/stellar-quickstart-image-usage',
      },
      {
        title: 'Testing Transactions on Testnet',
        href: '/docs/guides/testing-transactions-testnet',
      },
      {
        title: 'Testnet Payment Tutorial',
        href: '/docs/guides/testnet-payment-tutorial',
      },
      {
        title: 'DeFi dApp Tutorial',
        href: '/docs/examples/defi-dapp-tutorial',
      },
      {
        title: 'Cross-Contract Calls',
        href: '/docs/guides/cross-contract-calls',
      },
      {
        title: 'Invoking a Soroban Contract from React',
        href: '/docs/guides/invoke-soroban-contract-react',
      },
      {
        title: 'Soroban Guides Index',
        href: '/docs/guides/soroban-index',
      },
      {
        title: 'Soroban Contract Authoring & Deploy Tutorial',
        href: '/docs/guides/soroban-authoring-deploy-tutorial',
      },
      {
        title: 'Soroban Resources Consolidated Guide',
        href: '/docs/guides/soroban-resources-consolidated-guide',
      },
      {
        title: 'Error Handling Patterns',
        href: '/docs/guides/error-handling-patterns',
      },
      {
        title: 'Hook Error Handling',
        href: '/docs/guides/hook-error-handling',
      },
      {
        title: 'Per-Hook Telemetry',
        href: '/docs/guides/per-hook-telemetry',
      },
      {
        title: 'Wallet UX Patterns',
        href: '/docs/guides/wallet-ux-patterns',
      },
      {
        title: 'Wallet Balance Widget',
        href: '/docs/guides/wallet-balance-widget',
      },
      {
        title: 'Filter Balances by Asset Code',
        href: '/docs/guides/filter-balances-by-asset-code',
      },
      {
        title: 'Currency Localization',
        href: '/docs/guides/currency-localization',
      },
      {
        title: 'Loading State Patterns for Stellar Hooks',
        href: '/docs/guides/loading-state-patterns-stellar-hooks',
      },
      {
        title: 'Empty State UX Patterns for Wallet Flows',
        href: '/docs/guides/empty-state-ux-wallet-flows',
      },
      {
        title: 'Optimistic UI for Payment Submissions',
        href: '/docs/guides/optimistic-ui-payment-submissions',
      },
      {
        title: 'Race Conditions in Wallet Driven Flows',
        href: '/docs/guides/race-conditions-wallet-flows',
      },
      {
        title: 'Wallet Integration Deep-Dive',
        href: '/docs/guides/wallet-integration-deep-dive',
      },
      {
        title: 'Custom Hook Authoring',
        href: '/docs/guides/custom-hook-authoring-playbook',
      },
      {
        title: 'Adding & Authoring Custom Hooks',
        href: '/docs/guides/custom-hook-with-add',
      },
      {
        title: 'Using Custom Endpoints',
        href: '/docs/guides/custom-endpoints',
      },
      {
        title: 'Package Managers & Lockfiles',
        href: '/docs/guides/package-managers-and-lockfiles',
      },
      {
        title: 'Bundle Size Analysis',
        href: '/docs/guides/bundle-size-analysis',
      },
      {
        title: 'Optimizing Transaction Sizes',
        href: '/docs/guides/optimizing-transaction-sizes',
      },
      {
        title: 'Bundle Size Analysis',
        href: '/docs/guides/bundle-size-analysis',
      },
      {
        title: 'Stellar Memo Best Practices',
        href: '/docs/guides/stellar-memo-best-practices',
      },
      {
        title: 'Transaction Batching',
        href: '/docs/guides/transaction-batching',
      },
      {
        title: 'Rate Limiting Horizon Requests',
        href: '/docs/guides/rate-limiting-horizon-requests',
      },
      {
        title: 'Fetching Account Balances with Horizon',
        href: '/docs/guides/fetching-account-balances-horizon',
      },
      {
        title: 'Property-Based Testing for XDR',
        href: '/docs/guides/property-based-testing-xdr',
      },
      {
        title: 'Streaming Payments from Horizon',
        href: '/docs/guides/streaming-payments-horizon',
      },
      { title: 'Claimable Balances', href: '/docs/guides/claimable-balances' },
      {
        title: 'Revoking Trust for an Asset',
        href: '/docs/guides/revoking-trust-for-asset',
      },
      {
        title: 'Time Locked Transactions',
        href: '/docs/guides/time-locked-transactions',
      },
      {
        title: 'Horizon vs Soroban RPC',
        href: '/docs/guides/horizon-vs-soroban-rpc',
      },
      {
        title: 'Asset Authorization Flags',
        href: '/docs/guides/asset-auth-flags',
      },
      {
        title: 'Formatting Asset Amounts',
        href: '/docs/guides/formatting-asset-amounts',
      },
      {
        title: 'XLM Units: Lumens and Stroops',
        href: '/docs/guides/xlm-units',
      },
      {
        title: 'Creating and Managing DEX Offers',
        href: '/docs/guides/offer-creation-management',
      },
      { title: 'Documentation Roadmap', href: '/docs/guides/roadmap' },
      {
        title: 'Security Hardening',
        href: '/docs/guides/security-hardening',
      },
      { title: 'Security Policy', href: '/docs/guides/security-policy' },
      { title: 'Glossary', href: '/docs/guides/glossary' },
    ],
  },

  // --------------------------------------------------------------------------
  // SDK & Reference
  // --------------------------------------------------------------------------
  {
    title: 'SDK & Reference',
    icon: <Database className="h-5 w-5" />,
    defaultOpen: true,
    pages: [
      { title: 'Hosted API (Roadmap)', href: '/docs/api' },
      { title: 'Overview', href: '/docs/sdk/overview' },
      { title: 'API Reference', href: '/docs/sdk/api-reference' },
      { title: 'Wallet Integration', href: '/docs/sdk/wallet-integration' },
    ],
  },

  // --------------------------------------------------------------------------
  // Hooks
  // --------------------------------------------------------------------------
  {
    title: 'Hooks',
    icon: <Component className="h-5 w-5" />,
    defaultOpen: false,
    pages: [
      { title: 'Hooks Cookbook', href: '/docs/hooks/cookbook' },
      { title: 'useStellarWallet', href: '/docs/hooks/use-stellar-wallet' },
      { title: 'useStellarBalances', href: '/docs/hooks/use-stellar-balances' },
      { title: 'useStellarPayment', href: '/docs/hooks/use-stellar-payment' },
      {
        title: 'useTransactionHistory',
        href: '/docs/hooks/use-transaction-history',
      },
      { title: 'useTrustlines', href: '/docs/hooks/use-trustlines' },
      { title: 'useStellarAccount', href: '/docs/hooks/use-stellar-account' },
      { title: 'useSignerAccount', href: '/docs/hooks/use-signer-account' },
      {
        title: 'useSponsoredReserves',
        href: '/docs/hooks/use-sponsored-reserves',
      },
      {
        title: 'useClaimableBalances',
        href: '/docs/hooks/use-claimable-balances',
      },
      {
        title: 'useClaimableBalanceList',
        href: '/docs/hooks/use-claimable-balance-list',
      },
      {
        title: 'useCreateClaimableBalance',
        href: '/docs/hooks/use-create-claimable-balance',
      },
      { title: 'useOfferBook', href: '/docs/hooks/use-offer-book' },
      { title: 'useSorobanContract', href: '/docs/hooks/use-soroban-contract' },
      { title: 'useSorobanEvents', href: '/docs/hooks/use-soroban-events' },
      { title: 'useSep10Auth', href: '/docs/hooks/use-sep10-auth' },
      { title: 'useSep12Kyc', href: '/docs/hooks/use-sep12-kyc' },
      {
        title: 'useSep24Interactive',
        href: '/docs/hooks/use-sep24-interactive',
      },
      { title: 'useSep6', href: '/docs/hooks/use-sep6' },
      {
        title: 'useSep41Token',
        href: '/docs/hooks/use-sep41-token',
      },
      {
        title: 'useFederationLookup',
        href: '/docs/hooks/use-federation-lookup',
      },
      {
        title: 'useSep30Recovery',
        href: '/docs/hooks/use-sep30-recovery',
      },
      {
        title: 'useSep38Quote',
        href: '/docs/hooks/use-sep38-quote',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // Integrations
  // --------------------------------------------------------------------------
  {
    title: 'Integrations',
    icon: <Plug className="h-5 w-5" />,
    defaultOpen: false,
    pages: [
      { title: 'Overview', href: '/docs/integrations' },
      {
        title: 'Wallets (Freighter, Albedo, Lobstr, xBull, Hana)',
        href: '/docs/integrations/wallets',
      },
      { title: 'WalletConnect', href: '/docs/integrations/walletconnect' },
      { title: 'Stellar Horizon', href: '/docs/integrations/horizon' },
      { title: 'Horizon Proxy', href: '/docs/integrations/horizon-proxy' },
      {
        title: 'Horizon Rate Limiter',
        href: '/docs/integrations/horizon-rate-limiter',
      },
      {
        title: 'Soroban (Smart Contracts)',
        href: '/docs/integrations/soroban',
      },
      { title: 'Testing (MSW)', href: '/docs/integrations/testing' },
    ],
  },

  // --------------------------------------------------------------------------
  // (c) Docs Contributing — docs-site infrastructure and process
  // --------------------------------------------------------------------------
  {
    title: 'Docs Contributing',
    icon: <FileText className="h-5 w-5" />,
    defaultOpen: false,
    pages: [
      { title: 'Contributing', href: '/docs/guides/contributing' },
      {
        title: 'Pull Request Template',
        href: '/docs/guides/pull-request-template',
      },
      { title: 'Docs Style Guide', href: '/docs/guides/style-guide' },
      {
        title: 'Contributing Checklist',
        href: '/docs/guides/contributing-checklist',
      },
      {
        title: 'Pull Request Template',
        href: '/docs/guides/pull-request-template',
      },
      { title: 'Style Guide', href: '/docs/guides/style-guide' },
      {
        title: 'Formatting Conventions',
        href: '/docs/guides/formatting-conventions',
      },
      {
        title: 'Text Length & Readability',
        href: '/docs/guides/text-length-readability',
      },
      { title: 'Add a Docs Page', href: '/docs/guides/add-docs-page' },
      {
        title: 'Configure the Sidebar',
        href: '/docs/guides/configure-sidebar',
      },
      {
        title: 'Navigation Configuration',
        href: '/docs/guides/navigation-configuration',
      },
      {
        title: 'Interview Template',
        href: '/docs/guides/interview-template',
      },
      {
        title: 'MDX Custom Components',
        href: '/docs/guides/mdx-custom-components',
      },
      { title: 'Link Validation', href: '/docs/guides/link-validation' },
      {
        title: 'Testing Docs Changes',
        href: '/docs/guides/testing-docs-changes',
      },
      { title: 'Pull Request Previews', href: '/docs/guides/pr-previews' },
      { title: 'Editor Setup', href: '/docs/guides/editor-setup' },
      {
        title: 'ESLint Configuration',
        href: '/docs/guides/eslint-configuration',
      },
      {
        title: 'Diagram & Image Style',
        href: '/docs/guides/diagram-image-style',
      },
      {
        title: 'Stellar Memo Best Practices',
        href: '/docs/guides/stellar-memo-best-practices',
      },
      {
        title: 'Optimizing Transaction Sizes',
        href: '/docs/guides/optimizing-transaction-sizes',
      },
      {
        title: 'Screenshot Workflow',
        href: '/docs/guides/screenshot-workflow',
      },
      {
        title: 'Docs Build Performance',
        href: '/docs/guides/docs-build-performance-tips',
      },
      { title: 'Content Caching', href: '/docs/guides/content-caching' },
      {
        title: 'Performance Budget',
        href: '/docs/guides/performance-budget-guide',
      },
      {
        title: 'Release Notes Workflow',
        href: '/docs/guides/release-notes-workflow',
      },
      {
        title: 'Versioned Docs Strategy',
        href: '/docs/guides/versioned-docs-strategy',
      },
      { title: 'Redirects Map', href: '/docs/guides/redirects-map' },
      { title: 'Search Experience', href: '/docs/guides/search' },
      {
        title: 'Offline Reading Export',
        href: '/docs/guides/offline-reading',
      },
      {
        title: 'Streaming Payments from Horizon',
        href: '/docs/guides/streaming-payments-horizon',
      },
      { title: 'Claimable Balances', href: '/docs/guides/claimable-balances' },
      {
        title: 'Revoking Trust for an Asset',
        href: '/docs/guides/revoking-trust-for-asset',
      },
      {
        title: 'Time Locked Transactions',
        href: '/docs/guides/time-locked-transactions',
      },
      {
        title: 'Horizon vs Soroban RPC',
        href: '/docs/guides/horizon-vs-soroban-rpc',
      },
      {
        title: 'Accessibility Guide',
        href: '/docs/guides/accessibility-guide',
      },
      {
        title: 'Internationalization Guide',
        href: '/docs/guides/internationalization-guide',
      },
    ],
  },

  // -------------------------------------------------------------------------
  // Components
  // -------------------------------------------------------------------------
  {
    title: 'Components',
    icon: <Paintbrush className="h-5 w-5" />,
    defaultOpen: false,
    pages: [
      {
        title: 'WalletConnectButton',
        href: '/docs/components/connect-wallet-button',
      },
      {
        title: 'AccountSwitcher & DisconnectConfirmDialog',
        href: '/docs/components/account-management',
      },
      {
        title: 'AddressInput, AssetPicker & MemoInput',
        href: '/docs/components/stellar-inputs',
      },
      {
        title: 'TransactionConfirmModal & FeeSelector',
        href: '/docs/components/transaction-confirmation',
      },
      {
        title: 'ToastProvider',
        href: '/docs/components/toast-provider',
      },
      {
        title: 'ContractCallForm',
        href: '/docs/components/contract-call-form',
      },
      {
        title: 'ContractCallPreview',
        href: '/docs/components/contract-call-preview',
      },
      {
        title: 'ContractEventFeed',
        href: '/docs/components/contract-event-feed',
      },
    ],
  },
];
