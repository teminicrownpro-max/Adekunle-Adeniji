"""Single-narrator script for the Group 8 deck, slides 1-13.

One entry per slide; each entry is a list of phrases of 4 to 15 words (YarnGPT
mumbles very short inputs and drifts on long ones). Numbers are spelled out the way they should be
read. A phrase ending in , or : gets a short pause; one ending in . ? gets a
sentence pause.
"""

SLIDES = [
    # 1 Title
    [
        'Good evening, everyone, and thank you for joining us.',
        'We are Group eight, Adekunle Adeniji and Kola Bankole.',
        'Our presentation is called, More Complaints, Less Relief.',
        'We studied nineteen point six million complaints',
        'from the Consumer Financial Protection Bureau,',
        'to show financial services leaders where consumers are struggling,',
        'and how well companies are responding.',
    ],
    # 2 Agenda
    [
        'Our audience is leaders at banks, lenders, credit agencies and payment apps,',
        'plus the regulators who supervise them.',
        'Our business question is this:',
        'where should companies focus, to cut complaints and resolve them better?',
        'Our short answer is to fix credit report accuracy,',
        'make dispute outcomes consistent, and measure relief, not just speed.',
        'First, we introduce the data and our key highlights.',
        'Then we show where complaints come from, how companies respond,',
        'and what we recommend to them.',
    ],
    # 3 Data
    [
        'Our data is the Consumer Complaint Database,',
        'a public government database, updated every single day.',
        'We downloaded it on the fourth of December.',
        'It holds nineteen point six million complaints, going back to twenty eleven.',
        'We took three steps to prepare the data.',
        'First, we mapped twenty one product labels into eight product families.',
        'Second, we measured outcomes on twenty twenty five,',
        "because nine percent of this year's complaints are still open.",
        'Third, we built rate measures, such as on time response and relief rates.',
        'One caveat: these are consumer submissions, not verified findings.',
    ],
    # 4 Highlights
    [
        'Here are the four numbers to remember.',
        'Complaints in twenty twenty five were twenty times higher than in twenty nineteen.',
        'Eighty eight percent of them were about credit reporting.',
        'The companies answered ninety nine point five percent of complaints on time,',
        'so speed is not the problem.',
        'But outside credit reporting, only four percent of complaints',
        'won money back in twenty twenty five,',
        'which is half the rate of two years earlier.',
    ],
    # 5 Volume
    [
        'This is the volume view from our Complaint Landscape dashboard.',
        'Orange is credit reporting, and grey is every other product combined.',
        'From twenty nineteen to twenty twenty five,',
        'complaints rose from about two hundred and seventy seven thousand,',
        'to five point four million.',
        'Credit reporting accounts for ninety percent of that growth.',
        'Its share went from half of all complaints, to eighty eight percent.',
        'And twenty twenty six is not slowing down.',
        'With one month still to go, complaints are already',
        'twenty eight percent above all of twenty twenty five.',
    ],
    # 6 Issues and companies
    [
        'Now let us drill into the credit reporting complaints from twenty twenty five.',
        'There were four point eight million of them,',
        'and the picture is very concentrated.',
        'Ninety nine percent of them cite just three issues,',
        'led by incorrect information on a credit report, at fifty eight point five percent.',
        'Ninety five percent name one of the three bureaus: Equifax, TransUnion, or Experian.',
        'More than two thousand other companies share less than five percent.',
        'So the biggest lever is credit report accuracy,',
        'and how consumer disputes are handled.',
    ],
    # 7 Outside credit reporting
    [
        'But this is not only a credit reporting story.',
        'Outside credit reporting, complaints still grew four point six times since twenty nineteen.',
        'Money transfer and crypto grew almost seventeen times,',
        'led by Block, the company behind Cash App,',
        'and Early Warning Services, the company behind Zelle.',
        'Thirteen percent of those complaints involve fraud or a scam.',
        'Debt collection grew six times,',
        'and forty percent of those consumers say they do not owe the debt.',
        'Mortgages are the one product that stayed flat.',
        'Next, let us look at how companies are responding.',
    ],
    # 8 Monetary relief
    [
        'Our Resolution Quality dashboard looks at what happens after a complaint is filed.',
        'Let us start with speed.',
        'In twenty twenty five, ninety nine point five percent of complaints',
        'received a timely response from the company.',
        'But outcomes are a different story.',
        'This chart shows the share of complaints closed with money back.',
        'The grey line, all complaints, fell from nine point one percent in twenty twelve,',
        'to under half a percent,',
        'partly because credit reporting complaints rarely involve money.',
        'So the orange line leaves out credit reporting.',
        'It held at around eight percent for a decade,',
        'then halved to four percent between twenty twenty three and twenty twenty five.',
    ],
    # 9 Relief by product
    [
        'Relief also depends heavily on the product.',
        'This is the share of twenty twenty five complaints closed with any relief:',
        'money back, or a fix such as a corrected credit report.',
        'Credit reporting and credit cards are highest.',
        'The orange bars are the gaps.',
        'Money transfer is at three point nine percent,',
        'even though many of those complaints are about fraud.',
        'Mortgage is at four point four percent,',
        'and student loans at just one point six percent.',
        'Student loans also stand out for speed.',
        'Only seventy percent were answered on time in twenty twenty five,',
        'down from ninety seven percent in twenty nineteen.',
    ],
    # 10 Bureaus
    [
        'The most surprising finding is in the three credit agencies.',
        'Their complaints are almost identical:',
        'about fifty eight percent incorrect information,',
        'twenty two percent improper use,',
        'and seventeen percent investigation problems.',
        'Yet their outcomes are completely different,',
        'and they change from year to year.',
        'In twenty twenty five, Equifax and TransUnion',
        'closed about sixty four percent of complaints with relief,',
        'while Experian closed just zero point four percent,',
        'down from forty five percent in twenty twenty two.',
        'Same complaints, but different outcomes.',
        'That points to inconsistent dispute handling.',
    ],
    # 11 Dashboards
    [
        'Here is how our two dashboards fit together.',
        'The Complaint Landscape shows where complaints come from.',
        'The Resolution Quality dashboard shows what happens to them.',
        'They share the same filters for year, product family, company and state,',
        'and they follow one colour rule.',
        'Orange marks something to act on, and grey is context.',
        'These are the eight key metrics we recommend',
        'that stakeholders track every month.',
    ],
    # 12 Recommendations
    [
        'Based on this, we recommend four moves.',
        'Number one: fix report accuracy at the source.',
        'Incorrect information alone drove two point eight million complaints,',
        'about half of everything filed in twenty twenty five.',
        'So the agencies, and the lenders that supply their data, have the biggest lever.',
        'Number two: make dispute outcomes consistent across the agencies,',
        'with supervisors reviewing why relief ranges',
        'from under one percent to sixty four percent.',
        'Number three: close service gaps where complaints are growing.',
        'That means student loan response times,',
        'debt collectors verifying debts before collecting,',
        'and payment apps handling fraud.',
        'Number four: measure outcomes, not just speed,',
        'by adding relief rate to the scorecard.',
    ],
    # 13 Next steps
    [
        'Finally, here are our next steps.',
        "Refresh the dashboards every month, as this year's open complaints close.",
        'Compare states and companies fairly, by adjusting for size.',
        "Use text analysis on the consumers' written stories, to find root causes.",
        'And pilot weekly tracking of student loan response times.',
        'In short: more complaints, less relief, and clear places to act.',
        'Thank you for listening. We are happy to take your questions.',
    ],
]

if __name__ == "__main__":
    n = sum(len(p.split()) for s in SLIDES for p in s)
    print(len(SLIDES), "slides,", sum(map(len, SLIDES)), "phrases,", n, "words")
    for i, s in enumerate(SLIDES, 1):
        for p in s:
            if len(p.split()) > 15 or len(p.split()) < 4:
                print("BAD", i, len(p.split()), p)
