import React from 'react';
import { Link } from 'react-router-dom';
import { CHART, HBars, Tile } from '../../components/ChartKit';
import { DataTable, P, RAIL_REPO, Section, Sources, StudyPage, railSchema } from '../../components/RailStudy';

const ARA = 'https://www.networkrail.co.uk/wp-content/uploads/2023/07/Network-Rail-Annual-Report-and-Accounts-2026.pdf';

const SCHEMA = railSchema(
  'railway-reuse-figures',
  '60% or 7%? How to read a railway reuse figure',
  'Network Rail reported two reuse figures for 2025/26: 60.2% of its waste, and 7% of its waste and virgin materials. Both are correct. This study explains the difference and gives six questions to ask of any reuse figure.',
  'railway waste, reuse rate, recycling rate, ballast reuse, Network Rail, circular economy metrics, material reuse target',
);

export const RailReuseFigures: React.FC = () => (
  <StudyPage
    schema={SCHEMA}
    title="60% or 7%? How to read a railway reuse figure"
    lede="In 2025/26 Network Rail reused 60.2% of its waste. In the same year it reused 7% of its waste and virgin materials. Both figures come from the same annual report and both are correct. They divide by different things, and knowing which is which changes what you would do next."
  >
    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
      <Tile kpi="99.7%" label="of waste kept out of landfill" />
      <Tile kpi="88.9%" label="of waste reused or recycled" />
      <Tile kpi="60.2%" label="of waste reused" />
      <Tile kpi="7%" label="of waste and virgin materials reused" />
    </div>

    <Section title="Four answers to one question">
      <P>
        Network Rail produced 1,560,313 tonnes of waste in 2025/26. Ask how much of it was dealt with well and you can get four answers, all published and all accurate.
      </P>
      <HBars
        title="Network Rail, 2025/26, by what is being counted"
        labelWidth="w-56"
        max={100}
        rows={[
          { label: 'Kept out of landfill', value: 99.7, display: '99.7%', color: CHART.gray },
          { label: 'Reused or recycled', value: 88.9, display: '88.9%', color: CHART.gray },
          { label: 'Reused, share of waste', value: 60.2, display: '60.2%' },
          { label: 'Reused, share of waste and virgin materials', value: 7, display: '7%', color: CHART.amber },
        ]}
        note="The first three divide by waste. The last divides by waste plus new materials, so it should not be compared directly with the others."
      />
      <P>
        The first three rows share a base, which is all the waste Network Rail reports from operations, maintenance, stations and projects. The last row adds the new material the railway brings in. The regulator&apos;s letter of March 2026 says the forecasts for that measure cover capital delivery projects only.
      </P>
    </Section>

    <Section title="One job, two scores">
      <P>
        A small example shows how far apart the two can be. The numbers here are invented. Suppose a renewal lifts 100 tonnes of old ballast and lays 100 tonnes of a half-new, half-used blend.
      </P>
      <DataTable
        label="Worked example of two reuse measures on one job"
        head={['What happens', 'Tonnes']}
        right={[1]}
        rows={[
          ['Old ballast lifted', '100'],
          ['Cleaned and laid again as half of the blend', '50'],
          ['Sent for reuse on a construction site', '40'],
          ['Too worn, recovered as fill', '10'],
          ['New stone bought for the other half of the blend', '50'],
        ]}
      />
      <P>
        Count reuse as a share of waste and the job scores 90%, because 90 of the 100 tonnes were used again somewhere. Count what stayed on the railway as a share of waste plus new stone and it scores 33%, because 50 tonnes are divided by 150. This second sum is our own illustration, as we have not found a published formula for the 7% figure.
      </P>
      <P>
        Neither score is wrong. The first tells you little was thrown away. The second tells you how much new material the railway still had to buy. If you want to cut quarrying, carbon and cost, the second is the one to watch.
      </P>
    </Section>

    <Section title="What the ballast figures show">
      <P>
        Network Rail says 18% of the ballast it bought in 2025/26, or 179,354 tonnes, was blended with used stone, and that the blend is half new and half used. That lets us work out two numbers the report does not give. Total ballast bought was about 996,000 tonnes. If the 179,354 tonnes is the weight of the blend, about 90,000 tonnes of it was used stone, or roughly 9% of all ballast bought.
      </P>
      <P>
        So a headline of 18% and a working figure of 9% describe the same activity. The scheme moved from pilot to business as usual in one year, and there is plenty of room left to grow.
      </P>
    </Section>

    <Section title="Trains are counted differently again">
      <P>
        The companies that own Britain&apos;s trains publish end-of-life figures too. The wording differs in ways that matter, so these three cannot be ranked against each other.
      </P>
      <DataTable
        label="End-of-life figures published by train owners"
        head={['Company', 'Figure', 'What it counts']}
        right={[1]}
        rows={[
          ['Angel Trains', '87%', 'Recycled, from 4,138 tonnes disposed of in 2025'],
          ['Porterbrook', '83%', 'Reuse and recycling together, 2025'],
          ['Eversholt Rail', '89%', 'Materials from end-of-life assets recycled'],
        ]}
      />
      <P>
        A gearbox refitted to another train and a gearbox melted for steel both count towards a combined rate. The first keeps the value of the machining, testing and approval that went into it. The second keeps the metal.
      </P>
    </Section>

    <Section title="Six questions to ask of any reuse figure">
      <ol className="list-decimal pl-5 space-y-3 text-gov-dark leading-relaxed">
        <li><strong>What is it divided by?</strong> Waste alone, or waste plus new material.</li>
        <li><strong>Whose material is it?</strong> All operations, or only large projects.</li>
        <li><strong>Reused where?</strong> Back on the railway in the same job, or as fill on a building site.</li>
        <li><strong>Is reuse shown apart from recycling?</strong> If the two are added together, you cannot tell a refitted part from scrap metal.</li>
        <li><strong>Was it weighed or estimated?</strong> Network Rail&apos;s own notes say that where waste goes to a processing site, the overall rates of that site are applied. That is a normal method, and it means part of the figure is an average.</li>
        <li><strong>Has the measure changed?</strong> Reuse was 70.4% of waste in 2024/25 and 60.2% in 2025/26. The target on the wider measure was 30% and has been revised to 14% for 2026/27 after a review of the data.</li>
      </ol>
    </Section>

    <Section title="What would settle it">
      <P>
        Neither figure says what the material was, what condition it was in or what it did next. Five facts for each batch would answer most of these questions: material, condition, where it came from, where it went and what it was worth there.
      </P>
      <P>
        The timing is good. The Office of Rail and Road plans to commission an independent review of how Network Rail forecasts reuse, records the data and finds opportunities. Our{' '}
        <Link to="/research/rail-contracts-ending-2027-2031" className="text-gov-blue underline hover:text-gov-blue-dark">study of rail contracts</Link>{' '}
        shows when buyers could start asking suppliers for those five facts.
      </P>
    </Section>

    <Sources
      items={[
        { href: ARA, text: 'Annual Report and Accounts 2026, Network Rail, July 2026: waste tonnage, reuse, recycling, landfill, ballast and the 7% and 14% figures' },
        { href: 'https://www.orr.gov.uk/annual-assessment-network-rail-2025-2026/environment', text: 'Annual assessment of Network Rail 2025 to 2026, environment, Office of Rail and Road: 88.9% and the planned review' },
        { href: 'https://www.orr.gov.uk/annual-assessment-network-rail-2024-2025/environment-and-resilience', text: 'Annual assessment of Network Rail 2024 to 2025, Office of Rail and Road: 70.4%' },
        { href: 'https://www.orr.gov.uk/sites/default/files/2026-03/2026-03-20-letter-to-nr-re-environmental-measures-for-cp7.pdf', text: 'Letter on environmental measures for Control Period 7, Office of Rail and Road, 20 March 2026' },
        { href: 'https://angeltrains.co.uk/wp-content/uploads/2026/06/AT-Sustainability-Report-25-26.pdf', text: 'Sustainability Report 2025/26, Angel Trains' },
        { href: 'https://www.porterbrook.co.uk/wp-content/uploads/2026/04/Porterbrook_Sustainability_Report_2025.pdf', text: 'Sustainability Report 2025, Porterbrook' },
        { href: 'https://eversholtrail.co.uk/wp-content/uploads/2026/05/Eversholt-Rail-Sustainability-Report-2025.pdf', text: 'Sustainability Report 2025, Eversholt Rail' },
        { href: RAIL_REPO, text: 'The published figures with their source wording' },
      ]}
    />
  </StudyPage>
);

export default RailReuseFigures;
