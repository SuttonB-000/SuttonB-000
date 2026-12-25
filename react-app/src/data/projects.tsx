import type { ReactNode } from 'react';
import type { ResourceLink, WriteupSection } from '../types';

export type FeaturedProject = {
  title: string;
  description: string;
  status?: string;
  contribution: string;
  features: string[];
  limitations: string;
  links: ResourceLink[];
};

export type ProjectPageData = {
  title: string;
  summary: string;
  description: string;
  resourceLinks: ResourceLink[];
  sections: WriteupSection[];
  pageClass?: string;
};

export const featuredProjects: FeaturedProject[] = [
  {
    title: 'Money Bags',
    description: 'Money Bags is an in-progress Android budgeting app that organizes money into named categories - or "bags" - such as groceries or savings. It shows each bag\'s balance, your overall balance, and how much money remains available to budget.',
    status: 'Budget balances currently reset when the app is freshly launched.',
    contribution: 'I built Money Bags from scratch as a class project, implementing the budgeting logic, Android interface, and customization settings.',
    features: [
      'Create, rename, and delete budget bags.',
      'Add income and allocate available money between bags.',
      'Record spending against a bag, reducing its balance and the overall total.',
      'Customize dark mode, text size, and displayed currency.',
    ],
    limitations: 'budget data isn\'t saved across fresh app launches, spending has no transaction history, and currency selection changes formatting, not exchange rates.',
    links: [
      { label: 'View Money Bags source code', href: 'https://github.com/SuttonB-000/MoneyBagsAndroidApp' },
      { label: 'Read the Money Bags project write-up', href: 'projects/money-bags.html' },
    ],
  },
  {
    title: 'Secure Packager',
    description: 'Secure Packager is a browser-based React and TypeScript demo that encrypts text messages or files into downloadable packages. Users can later reopen a package with its matching key to recover the original content and verify its integrity.',
    contribution: 'I built Secure Packager from scratch, implementing the React and TypeScript interface, browser-based encryption and decryption, and package import and export workflows.',
    features: [
      'Encrypt text and files in the browser using the Web Crypto API and AES-GCM.',
      'Download encrypted packages and their matching keys separately.',
      'Reopen packages to recover content and check its SHA-256 hash.',
      'Reject incorrect keys, damaged ciphertext, and invalid or unsupported packages.',
    ],
    limitations: 'Source files are limited to 4 MiB. Keys are downloaded without password protection; anyone with both the package and key can decrypt the content, and lost keys cannot be recovered. It is a learning/demo application, not an independently security-audited product.',
    links: [
      { label: 'View the Secure Packager source code', href: 'https://github.com/SuttonB-000/Secure-Packager-WebApp' },
      { label: 'View the Secure Packager App', href: 'https://suttonb-000.github.io/Secure-Packager-WebApp/' },
      { label: 'Read the Secure Packager project write-up', href: 'projects/secure-packager.html' },
    ],
  },
  {
    title: 'Secret Scanner',
    description: 'Secret Scanner is a Python command-line tool I built as a course project. It scans files and directories for patterns that may indicate exposed secrets, and I also use it to check other projects.',
    contribution: 'I built the scanner and improved how it reports findings and checks patterns, including adding a literal-prefix filter to skip unnecessary regular-expression checks.',
    features: [
      'Scan files and directories for patterns that may indicate exposed secrets.',
      'Print each finding with a concise label, filename, and line number as it is discovered.',
      'Skip regular-expression checks when a line lacks a pattern’s reliable literal prefix.',
    ],
    limitations: 'Findings include the full matched text, so output can expose the very values being scanned for. A match indicates a possible secret and needs review.',
    links: [
      { label: 'Read the Secret Scanner project write-up', href: 'projects/SecretScannerPy/SecretScanner.html' },
    ],
  },
];

function Screenshot({ src, alt, width, height, caption }: { src: string; alt: string; width: number; height: number; caption: string }): ReactNode {
  return (
    <figure>
      <img src={`${import.meta.env.BASE_URL}${src}`} alt={alt} width={width} height={height} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export const moneyBagsPage: ProjectPageData = {
  title: 'Money Bags',
  summary: 'An in-progress Android budgeting app for allocating income to named budget bags and recording spending.',
  description: 'Money Bags Android budgeting project: screenshots, technical decisions, and development challenges.',
  resourceLinks: [
    { label: 'View Money Bags source code', href: 'https://github.com/SuttonB-000/MoneyBagsAndroidApp' },
  ],
  sections: [
    {
      id: 'screenshots',
      title: 'Screenshots',
      content: <>
        <Screenshot src="assets/projects/money-bags/dashboard.png" alt="Money Bags dashboard showing a $950.00 overall balance, $232.00 left to budget, and four named budget bags." width={295} height={602} caption="The dashboard brings together the overall balance, money left to budget, individual bag balances, and controls for adding income and tracking spending." />
        <Screenshot src="assets/projects/money-bags/dashboard-after-spending.png" alt="Dashboard after spending, showing a $906.73 overall balance and $19.73 remaining in the Pizza Night bag." width={295} height={501} caption="After a $43.27 Pizza Night expense, the captured overall balance is $906.73 and the Pizza Night bag has $19.73 remaining." />
        <Screenshot src="assets/projects/money-bags/transaction-history.png" alt="Transaction history listing $950.00 in income and a $43.27 Pizza Night expense, with timestamps and totals." width={287} height={294} caption="The History screen lists income and spending entries alongside their timestamps and summarizes total income and spending." />
        <Screenshot src="assets/projects/money-bags/settings.png" alt="Settings showing a Dark Mode toggle, text size set to 120%, American Dollar currency, version 0.1.1, and a Help button." width={295} height={425} caption="Settings include a Dark Mode toggle and text-size slider, plus the selected currency, app version, and access to Help." />
      </>,
    },
    {
      id: 'technical-decisions',
      title: 'Technical decisions',
      content: <>
        <h3>Saving the budget as one local snapshot</h3>
        <p>I wanted a simple app for tracking spending and savings without requiring a sign-in or account creation. I chose to keep the budget on the device, saving bag names, balances, and transaction history together as a JSON snapshot in SharedPreferences. This avoids the need for a backend or account system. The trade-off is that the current app does not sync budgets across devices.</p>
        <h3>Separating budgeting rules from the interface</h3>
        <p>I kept the logic for income, spending, and budget allocation separate from the Compose components so I could test those operations without interacting with the interface. This adds some structure to the code, and the UI still needs to explain rejected operations, such as an attempt to spend more than a bag's balance.</p>
      </>,
    },
    {
      id: 'challenges',
      title: 'Challenges encountered',
      content: <p>This section is not written yet.</p>,
    },
  ],
};

export const securePackagerPage: ProjectPageData = {
  title: 'Secure Packager',
  summary: 'A browser-based React and TypeScript demo for encrypting text and files into downloadable packages.',
  description: 'Secure Packager browser encryption demo: screenshots, technical decisions, and development challenges.',
  resourceLinks: [
    { label: 'View Secure Packager source code', href: 'https://github.com/SuttonB-000/Secure-Packager-WebApp' },
    { label: 'View the Secure Packager App', href: 'https://suttonb-000.github.io/Secure-Packager-WebApp/' },
  ],
  sections: [
    {
      id: 'screenshots',
      title: 'Screenshots',
      content: <>
        <Screenshot src="assets/SecurePackageOverview.png" alt="Secure Packager with an empty message field, file picker, and the start of the package-opening section." width={1770} height={1478} caption="The main interface offers message and file encryption, followed by a section for opening an existing package." />
        <Screenshot src="assets/SecurePackageEncrypt.png" alt="Message field containing I love to write code, encryption and hashing controls, and a displayed SHA-256 hash." width={1420} height={1112} caption="A sample message and its displayed SHA-256 hash. This screenshot illustrates hashing; it does not show a completed encryption result." />
      </>,
    },
    {
      id: 'technical-decisions',
      title: 'Technical decisions',
      content: <p>This section is not written yet.</p>,
    },
    {
      id: 'challenges',
      title: 'Challenges encountered',
      content: <p>This section is not written yet.</p>,
    },
  ],
};

export const secretScannerPage: ProjectPageData = {
  title: 'Secret Scanner',
  summary: 'Secret Scanner is a Python command-line tool I built as a course project. It scans files and directories for patterns that may indicate exposed secrets, and I also use it to check other projects.',
  description: 'Secret Scanner project write-up: a Python command-line tool for scanning files and directories for patterns that may indicate exposed secrets.',
  resourceLinks: [],
  pageClass: 'secret-scanner-page',
  sections: [
    {
      id: 'screenshots',
      title: 'Screenshots',
      content: <Screenshot src="assets/projects/secret-scanner-terminal.png" alt="Secret Scanner terminal output showing two labeled potential findings with filenames and line numbers, followed by a summary of two scanned files and six lines." width={896} height={150} caption="A sample scan showing how findings are labeled and located. The scan uses a test file with invalid keys created for this demonstration; the values shown are not working credentials." />,
    },
    {
      id: 'technical-decisions',
      title: 'Technical decisions',
      content: <>
        <h3>Printing findings as they are discovered</h3>
        <p>My first output displayed findings in a table. Sizing its columns meant keeping every finding in memory until the scan finished. I changed the output to print each finding on its own line, with a concise label, filename, and line number. The matched text remains unredacted so I can inspect it.</p>
        <p>Printing as the scan runs avoids buffering all findings, but output contributes to elapsed time. In one later run, line-by-line output took about 0.10 seconds longer. That was a single observation, not a controlled comparison; timing depends on the scan target and output.</p>
        <h3>Skipping regex checks with a literal-prefix filter</h3>
        <p>I added a filter for patterns with a reliably identified literal prefix. If a line does not contain that prefix, the scanner skips that pattern's regular expression. For example, a line without <code>AKIA</code> cannot match the AWS access-key-ID pattern that starts with <code>AKIA</code>. The line is still checked against other patterns, and patterns without a reliable prefix are checked on every line.</p>
        <p className="result-note"><strong>Observed comparison:</strong> Over the same files and lines, the optimized scan found the same number of potential secrets. Recorded scan time decreased from 14.63 to 5.29 seconds, about 63.8%. These timings describe that run and may vary with the scan target and output.</p>
        <h3>Pattern catalog credit</h3>
        <p>The regex catalog in <code>secret_scanner/patterns.json</code> is based on work by GitHub user <a href="https://github.com/odomojuli">odomojuli</a>.</p>
      </>,
    },
    {
      id: 'challenges',
      title: 'Challenges encountered',
      content: <>
        <h3>Making scan results easier to review</h3>
        <p>After I added recursive file and directory scanning, I found the results difficult to review. I changed each finding to include a concise label, filename, and line number, while retaining the full matched text for inspection.</p>
        <h3>Measuring scan performance</h3>
        <p>I measured the scanner on a Python project I had built, including <code>.py</code>, <code>.txt</code>, and <code>.md</code> files to avoid unrelated file types. One initial run covered 3,487 files and 1,046,294 lines in about 14.5 seconds. In a later comparison, the same files and lines produced the same number of potential findings; recorded time fell from 14.63 to 5.29 seconds after I added the prefix filter. The separate runs are observations, not a controlled benchmark.</p>
      </>,
    },
  ],
};
