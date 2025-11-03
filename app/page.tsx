'use client';

import { useState } from 'react';

export default function Home() {
  const [activeSection, setActiveSection] = useState('overview');

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <header className="text-center mb-12">
        <h1 className="text-5xl font-bold text-indigo-900 mb-4">💰 Teen Investing Guide</h1>
        <p className="text-xl text-gray-700">Making $2k/month at 17? Here's how to invest smart</p>
      </header>

      {/* Navigation */}
      <nav className="flex flex-wrap gap-2 justify-center mb-8">
        {[
          { id: 'overview', label: '📊 Overview' },
          { id: 'budget', label: '💵 Budget Plan' },
          { id: 'robinhood', label: '🦅 Robinhood Guide' },
          { id: 'webull', label: '🐂 Webull Guide' },
          { id: 'what-to-buy', label: '🎯 What to Buy' },
          { id: 'tips', label: '⚡ Pro Tips' },
        ].map((section) => (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id)}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeSection === section.id
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-indigo-100'
            }`}
          >
            {section.label}
          </button>
        ))}
      </nav>

      {/* Content Sections */}
      <div className="bg-white rounded-2xl shadow-xl p-8">
        {activeSection === 'overview' && <OverviewSection />}
        {activeSection === 'budget' && <BudgetSection />}
        {activeSection === 'robinhood' && <RobinhoodSection />}
        {activeSection === 'webull' && <WebullSection />}
        {activeSection === 'what-to-buy' && <WhatToBuySection />}
        {activeSection === 'tips' && <TipsSection />}
      </div>
    </div>
  );
}

function OverviewSection() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-indigo-900 mb-6">🎯 Your Situation</h2>

      <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-lg">
        <h3 className="text-xl font-bold text-yellow-900 mb-3">⚠️ IMPORTANT: Age Restriction</h3>
        <p className="text-gray-800 text-lg leading-relaxed">
          At 17, you <strong>cannot legally open</strong> a Robinhood or Webull account by yourself.
          You must be 18+ in the US. You have two options:
        </p>
        <ol className="list-decimal list-inside mt-4 space-y-2 text-gray-800">
          <li><strong>Wait until 18</strong> (safest option)</li>
          <li><strong>Custodial account</strong> - Have a parent/guardian open an account FOR you</li>
        </ol>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <div className="bg-green-50 p-6 rounded-xl">
          <h3 className="text-xl font-bold text-green-900 mb-3">✅ What You're Doing Right</h3>
          <ul className="space-y-2 text-gray-800">
            <li>• Making $2k/month at 17 is impressive</li>
            <li>• Thinking about investing early = smart</li>
            <li>• You have time on your side (compound growth)</li>
          </ul>
        </div>

        <div className="bg-blue-50 p-6 rounded-xl">
          <h3 className="text-xl font-bold text-blue-900 mb-3">🎯 Simple Goals</h3>
          <ul className="space-y-2 text-gray-800">
            <li>• Build emergency fund (3-6 months expenses)</li>
            <li>• Invest 10-20% of income</li>
            <li>• Learn as you go</li>
            <li>• Stay consistent</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function BudgetSection() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-indigo-900 mb-6">💵 Monthly Budget Plan ($2,000)</h2>

      <div className="space-y-4">
        <BudgetItem
          category="Emergency Fund (First Priority)"
          amount={400}
          percentage={20}
          description="Build to $6,000-12,000 first. Keep in high-yield savings (4-5% APY)"
          color="red"
        />

        <BudgetItem
          category="Investing (After Emergency Fund)"
          amount={400}
          percentage={20}
          description="Split between index funds and learning positions"
          color="green"
        />

        <BudgetItem
          category="Living Expenses"
          amount={800}
          percentage={40}
          description="Rent, food, transportation, bills"
          color="blue"
        />

        <BudgetItem
          category="Savings/Fun Money"
          amount={400}
          percentage={20}
          description="Short-term goals, entertainment, personal"
          color="purple"
        />
      </div>

      <div className="bg-indigo-50 p-6 rounded-xl mt-8">
        <h3 className="text-xl font-bold text-indigo-900 mb-3">📈 Investment Breakdown ($400/month)</h3>
        <ul className="space-y-3 text-gray-800">
          <li className="flex justify-between">
            <span>• <strong>$300</strong> - Index Funds (ETFs like VOO, VTI)</span>
            <span className="text-green-600 font-bold">75%</span>
          </li>
          <li className="flex justify-between">
            <span>• <strong>$100</strong> - Individual Stocks (learning)</span>
            <span className="text-blue-600 font-bold">25%</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function BudgetItem({ category, amount, percentage, description, color }: any) {
  const colors = {
    red: 'bg-red-500',
    green: 'bg-green-500',
    blue: 'bg-blue-500',
    purple: 'bg-purple-500',
  };

  return (
    <div className="border-2 border-gray-200 rounded-xl p-5">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-bold text-gray-900">{category}</h3>
        <div className="text-right">
          <div className="text-2xl font-bold text-indigo-600">${amount}</div>
          <div className="text-sm text-gray-600">{percentage}%</div>
        </div>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 mb-3">
        <div className={`${colors[color as keyof typeof colors]} h-3 rounded-full`} style={{ width: `${percentage}%` }}></div>
      </div>
      <p className="text-gray-700">{description}</p>
    </div>
  );
}

function RobinhoodSection() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-indigo-900 mb-6">🦅 Robinhood Step-by-Step</h2>

      <div className="bg-green-50 p-6 rounded-xl mb-6">
        <h3 className="text-xl font-bold text-green-900 mb-3">Best For:</h3>
        <p className="text-gray-800">Beginners, simple interface, fractional shares, crypto trading</p>
      </div>

      <div className="space-y-6">
        <Step
          number={1}
          title="Download & Sign Up"
          steps={[
            'Download Robinhood app (iOS/Android)',
            'You need to be 18+ to open account',
            'Enter: Name, Email, Phone, SSN',
            'Create password & enable 2FA'
          ]}
        />

        <Step
          number={2}
          title="Link Bank Account"
          steps={[
            'Tap "Account" → "Transfers"',
            'Select "Link Bank Account"',
            'Use instant verification or manual entry',
            'Verify with micro-deposits (1-2 days)'
          ]}
        />

        <Step
          number={3}
          title="Deposit Money"
          steps={[
            'Tap "Account" → "Transfers" → "Deposit"',
            'Enter amount (start with $100-500)',
            'Instant deposit available up to $1,000',
            'Funds available immediately for trading'
          ]}
        />

        <Step
          number={4}
          title="Buy Your First Stock/ETF"
          steps={[
            'Tap search icon (magnifying glass)',
            'Type ticker symbol (e.g., "VOO" or "AAPL")',
            'Tap "Trade" → "Buy"',
            'Enter dollar amount (can buy fractional)',
            'Review order → Swipe up to submit',
            'Order executes instantly during market hours'
          ]}
        />

        <Step
          number={5}
          title="Set Up Recurring Investments"
          steps={[
            'Search for stock/ETF',
            'Tap "Invest" → "Recurring"',
            'Choose: Daily, Weekly, or Monthly',
            'Set amount (e.g., $100 every Monday)',
            'Auto-invests to build consistency'
          ]}
        />
      </div>

      <div className="bg-blue-50 p-6 rounded-xl mt-6">
        <h3 className="text-xl font-bold text-blue-900 mb-3">⚡ Quick Tips</h3>
        <ul className="space-y-2 text-gray-800">
          <li>• <strong>Market Hours:</strong> 9:30 AM - 4:00 PM ET (Mon-Fri)</li>
          <li>• <strong>No Commissions:</strong> $0 to buy/sell stocks</li>
          <li>• <strong>Fractional Shares:</strong> Buy $10 of Amazon instead of full $180 share</li>
          <li>• <strong>Instant Deposits:</strong> Up to $1k available right away</li>
        </ul>
      </div>
    </div>
  );
}

function WebullSection() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-indigo-900 mb-6">🐂 Webull Step-by-Step</h2>

      <div className="bg-blue-50 p-6 rounded-xl mb-6">
        <h3 className="text-xl font-bold text-blue-900 mb-3">Best For:</h3>
        <p className="text-gray-800">Advanced charts, research tools, extended hours trading, paper trading (practice)</p>
      </div>

      <div className="space-y-6">
        <Step
          number={1}
          title="Download & Sign Up"
          steps={[
            'Download Webull app (iOS/Android)',
            'Must be 18+ to open account',
            'Enter: Name, Email, Phone, SSN',
            'Create password & PIN',
            'Complete suitability questionnaire'
          ]}
        />

        <Step
          number={2}
          title="Verify Identity"
          steps={[
            'Upload photo of driver\'s license/ID',
            'Take selfie for verification',
            'Wait 1-3 days for approval',
            'You\'ll get email when approved'
          ]}
        />

        <Step
          number={3}
          title="Link Bank & Deposit"
          steps={[
            'Tap "Account" → "Deposit/Withdraw"',
            'Select "Add Bank Account"',
            'Enter routing & account number',
            'Deposit funds (no instant deposit)',
            'Wait 3-5 business days for funds to clear'
          ]}
        />

        <Step
          number={4}
          title="Practice with Paper Trading"
          steps={[
            'Tap menu → "Paper Trading"',
            'Get $1,000,000 virtual money',
            'Practice buying/selling with no risk',
            'Learn the interface before using real money'
          ]}
        />

        <Step
          number={5}
          title="Buy Stocks/ETFs"
          steps={[
            'Search ticker (e.g., "VOO")',
            'Tap stock → "Trade" button',
            'Select "Buy" → Enter shares or dollar amount',
            'Choose order type: Market (instant) or Limit (set price)',
            'Review → "Submit Order"',
            'Order fills during market hours'
          ]}
        />

        <Step
          number={6}
          title="Use Advanced Features"
          steps={[
            'Extended Hours: Trade 4am-9:30am & 4pm-8pm ET',
            'Charts: Technical indicators, drawing tools',
            'News: Real-time news feed for stocks',
            'Analysis: Analyst ratings & financials'
          ]}
        />
      </div>

      <div className="bg-purple-50 p-6 rounded-xl mt-6">
        <h3 className="text-xl font-bold text-purple-900 mb-3">⚡ Quick Tips</h3>
        <ul className="space-y-2 text-gray-800">
          <li>• <strong>No Commissions:</strong> $0 to trade stocks/ETFs</li>
          <li>• <strong>Paper Trading:</strong> Practice first before risking real money</li>
          <li>• <strong>Extended Hours:</strong> Trade outside normal market hours</li>
          <li>• <strong>Better Research:</strong> More detailed charts than Robinhood</li>
        </ul>
      </div>
    </div>
  );
}

function Step({ number, title, steps }: any) {
  return (
    <div className="border-2 border-indigo-200 rounded-xl p-6 bg-gradient-to-r from-indigo-50 to-white">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
          {number}
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
          <ul className="space-y-2">
            {steps.map((step: string, idx: number) => (
              <li key={idx} className="text-gray-800 leading-relaxed">
                {step}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function WhatToBuySection() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-indigo-900 mb-6">🎯 What to Buy & When</h2>

      <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-lg mb-6">
        <h3 className="text-xl font-bold text-yellow-900 mb-3">⚠️ Golden Rule</h3>
        <p className="text-gray-800 text-lg">
          <strong>80% Index Funds, 20% Individual Stocks</strong> - This balances safety with learning
        </p>
      </div>

      <div className="space-y-6">
        <InvestmentCard
          title="🏆 Index Fund ETFs (Start Here)"
          type="PRIORITY #1"
          color="green"
          investments={[
            {
              ticker: 'VOO',
              name: 'Vanguard S&P 500',
              price: '~$450',
              why: 'Tracks 500 biggest US companies. Set it and forget it.',
              allocation: '$200-250/month'
            },
            {
              ticker: 'VTI',
              name: 'Vanguard Total Market',
              price: '~$240',
              why: 'Entire US stock market (3,500+ companies). Maximum diversification.',
              allocation: '$200-250/month'
            },
            {
              ticker: 'SCHD',
              name: 'Schwab Dividend',
              price: '~$28',
              why: 'Pays dividends (passive income). Great for long-term.',
              allocation: '$50-100/month'
            }
          ]}
        />

        <InvestmentCard
          title="🎓 Individual Stocks (Learning)"
          type="20% OF PORTFOLIO"
          color="blue"
          investments={[
            {
              ticker: 'AAPL',
              name: 'Apple',
              price: '~$175',
              why: 'Strong brand, consistent growth, beginner-friendly',
              allocation: '$25-50'
            },
            {
              ticker: 'MSFT',
              name: 'Microsoft',
              price: '~$380',
              why: 'Cloud computing, AI, Office, stable growth',
              allocation: '$25-50'
            },
            {
              ticker: 'GOOGL',
              name: 'Google',
              price: '~$140',
              why: 'Search, ads, cloud, YouTube - multiple revenue streams',
              allocation: '$25-50'
            },
            {
              ticker: 'NVDA',
              name: 'Nvidia',
              price: '~$850',
              why: 'AI chips leader (higher risk, high reward)',
              allocation: '$25-50'
            }
          ]}
        />

        <div className="bg-red-50 p-6 rounded-xl border-2 border-red-200">
          <h3 className="text-xl font-bold text-red-900 mb-4">🚫 AVOID These</h3>
          <ul className="space-y-3 text-gray-800">
            <li>• <strong>Penny Stocks:</strong> Stocks under $5 - usually scams or failing companies</li>
            <li>• <strong>Meme Stocks:</strong> GameStop, AMC - pure gambling, not investing</li>
            <li>• <strong>Options Trading:</strong> Can lose 100% of money instantly</li>
            <li>• <strong>Day Trading:</strong> 90% of day traders lose money</li>
            <li>• <strong>Crypto (for now):</strong> Too volatile - maybe 5% max when you're comfortable</li>
            <li>• <strong>Tips from social media:</strong> Do your own research always</li>
          </ul>
        </div>
      </div>

      <div className="bg-indigo-50 p-6 rounded-xl mt-6">
        <h3 className="text-xl font-bold text-indigo-900 mb-4">📅 Example Monthly Plan ($400)</h3>
        <div className="space-y-3 text-gray-800">
          <div className="flex justify-between p-3 bg-white rounded-lg">
            <span><strong>VOO</strong> (S&P 500)</span>
            <span className="font-bold text-green-600">$200</span>
          </div>
          <div className="flex justify-between p-3 bg-white rounded-lg">
            <span><strong>VTI</strong> (Total Market)</span>
            <span className="font-bold text-green-600">$100</span>
          </div>
          <div className="flex justify-between p-3 bg-white rounded-lg">
            <span><strong>AAPL</strong> (Apple)</span>
            <span className="font-bold text-blue-600">$50</span>
          </div>
          <div className="flex justify-between p-3 bg-white rounded-lg">
            <span><strong>MSFT</strong> (Microsoft)</span>
            <span className="font-bold text-blue-600">$50</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function InvestmentCard({ title, type, color, investments }: any) {
  const colors = {
    green: 'bg-green-50 border-green-300',
    blue: 'bg-blue-50 border-blue-300',
  };

  return (
    <div className={`${colors[color as keyof typeof colors]} border-2 rounded-xl p-6`}>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-2xl font-bold text-gray-900">{title}</h3>
        <span className="px-4 py-2 bg-white rounded-full text-sm font-bold text-gray-700">
          {type}
        </span>
      </div>

      <div className="space-y-4">
        {investments.map((inv: any, idx: number) => (
          <div key={idx} className="bg-white p-4 rounded-lg shadow-sm">
            <div className="flex justify-between items-start mb-2">
              <div>
                <span className="text-xl font-bold text-indigo-600">{inv.ticker}</span>
                <span className="text-gray-600 ml-2">{inv.name}</span>
              </div>
              <span className="text-sm font-semibold text-gray-700">{inv.price}</span>
            </div>
            <p className="text-gray-700 mb-2">{inv.why}</p>
            <div className="text-sm font-bold text-green-600">Monthly: {inv.allocation}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TipsSection() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-indigo-900 mb-6">⚡ Pro Tips for Success</h2>

      <div className="grid md:grid-cols-2 gap-6">
        <TipCard
          icon="🎯"
          title="Start Small"
          tips={[
            'Invest only what you can afford to lose',
            'Start with $100-500 to learn',
            'Increase as you get comfortable',
            'Never invest emergency fund money'
          ]}
          color="blue"
        />

        <TipCard
          icon="📊"
          title="Think Long-Term"
          tips={[
            'Stock market goes up over 10+ years',
            'Ignore daily price swings',
            'Don\'t panic sell when it drops',
            'Time in market > timing the market'
          ]}
          color="green"
        />

        <TipCard
          icon="🔄"
          title="Dollar-Cost Averaging"
          tips={[
            'Invest same amount every month',
            'Removes emotion from investing',
            'Buy more when prices low, less when high',
            'Set up automatic recurring investments'
          ]}
          color="purple"
        />

        <TipCard
          icon="📚"
          title="Keep Learning"
          tips={[
            'Read: "The Simple Path to Wealth"',
            'YouTube: Graham Stephan, Andrei Jikh',
            'Follow: r/investing, r/personalfinance',
            'Understand what you own'
          ]}
          color="yellow"
        />

        <TipCard
          icon="🛡️"
          title="Risk Management"
          tips={[
            'Never invest borrowed money',
            'Diversify across multiple stocks',
            'Emergency fund before investing',
            'Don\'t check portfolio every hour'
          ]}
          color="red"
        />

        <TipCard
          icon="💪"
          title="Build Good Habits"
          tips={[
            'Automate your investments',
            'Invest before you spend',
            'Track your net worth monthly',
            'Stay consistent, not perfect'
          ]}
          color="indigo"
        />
      </div>

      <div className="bg-gradient-to-r from-green-50 to-blue-50 p-8 rounded-xl mt-8 border-2 border-green-300">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">🚀 Your 6-Month Action Plan</h3>
        <div className="space-y-4">
          <ActionItem
            month="Month 1-2"
            action="Build emergency fund"
            amount="Save $1,000-2,000"
            detail="High-yield savings account (Ally, Marcus)"
          />
          <ActionItem
            month="Month 3"
            action="Open investment account"
            amount="Start with $100-300"
            detail="Robinhood or Webull, buy VOO"
          />
          <ActionItem
            month="Month 4-5"
            action="Regular investing"
            amount="$200-400/month"
            detail="80% VOO/VTI, 20% individual stocks"
          />
          <ActionItem
            month="Month 6"
            action="Increase contributions"
            amount="$400-600/month"
            detail="Stay consistent, review & learn"
          />
        </div>
      </div>

      <div className="bg-indigo-600 text-white p-8 rounded-xl text-center">
        <h3 className="text-3xl font-bold mb-4">🎓 Remember</h3>
        <p className="text-xl leading-relaxed">
          You're 17 and thinking about investing - you're already ahead of 95% of people.
          Start small, stay consistent, and let compound interest work its magic.
          By 30, you'll be financially way ahead of your peers. You got this! 💪
        </p>
      </div>
    </div>
  );
}

function TipCard({ icon, title, tips, color }: any) {
  const colors = {
    blue: 'border-blue-300 bg-blue-50',
    green: 'border-green-300 bg-green-50',
    purple: 'border-purple-300 bg-purple-50',
    yellow: 'border-yellow-300 bg-yellow-50',
    red: 'border-red-300 bg-red-50',
    indigo: 'border-indigo-300 bg-indigo-50',
  };

  return (
    <div className={`${colors[color as keyof typeof colors]} border-2 rounded-xl p-6`}>
      <div className="text-4xl mb-3">{icon}</div>
      <h3 className="text-xl font-bold text-gray-900 mb-4">{title}</h3>
      <ul className="space-y-2">
        {tips.map((tip: string, idx: number) => (
          <li key={idx} className="text-gray-800 flex items-start">
            <span className="text-indigo-600 mr-2">•</span>
            <span>{tip}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ActionItem({ month, action, amount, detail }: any) {
  return (
    <div className="bg-white p-5 rounded-lg shadow-sm">
      <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
        <div>
          <span className="font-bold text-indigo-600 text-lg">{month}:</span>
          <span className="text-gray-900 ml-2 text-lg">{action}</span>
        </div>
        <span className="font-bold text-green-600">{amount}</span>
      </div>
      <p className="text-gray-600 text-sm">{detail}</p>
    </div>
  );
}
