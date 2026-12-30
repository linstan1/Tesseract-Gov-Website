import React from 'react';
import { Link } from 'react-router-dom';
import { HBars, Tile } from '../../components/ChartKit';
import { DataTable, P, RAIL_REPO, Section, Sources, StudyPage, railSchema } from '../../components/RailStudy';

const SCHEMA = railSchema(
  'train-fleet-age-reuse',
  "Nearly a third of Britain's rail vehicles are in fleets averaging over 20 years old",
  '5,008 of 15,419 passenger vehicles run in fleets with an average age above 20 years. Some are being replaced. Others are being kept: in 2026 ScotRail extended leases on 543 vehicles by 3 to 10 years. The two cases need different plans for reusing parts.',
  'rolling stock age, train leasing, ScotRail, component reuse, end-of-life trains, rolling stock overhaul, circular economy',
);

export const TrainFleetAge: React.FC = () => (
  <StudyPage
    schema={SCHEMA}
    title="Nearly a third of Britain's rail vehicles are in fleets averaging over 20 years old"
    lede="On 31 March 2026 there were 15,419 passenger vehicles on Britain's railway, and 5,008 of them ran in fleets with an average age above 20 years. Some fleets that old have just been replaced. Others have had their leases extended by up to ten years. The parts plan is different for each."
  >
    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
      <Tile kpi="15,419" label="passenger vehicles, March 2026" />
      <Tile kpi="16.4" label="years, average age across all operators" />
      <Tile kpi="5,008" label="vehicles in fleets averaging over 20 years" />
      <Tile kpi="543" label="ScotRail vehicles with leases extended in 2026" />
    </div>

    <Section title="Where the older trains are">
      <HBars
        title="Operators with an average fleet age above 20 years, March 2026"
        labelWidth="w-48"
        rows={[
          { label: 'ScotRail, 1,037 vehicles', value: 26.26, display: '26.3 years' },
          { label: 'Northern, 956', value: 25.92, display: '25.9 years' },
          { label: 'Chiltern, 206', value: 25.36, display: '25.4 years' },
          { label: 'CrossCountry, 392', value: 24.6, display: '24.6 years' },
          { label: 'Grand Central, 60', value: 24.21, display: '24.2 years' },
          { label: 'Southeastern, 1,616', value: 23.51, display: '23.5 years' },
          { label: 'East Midlands Railway, 385', value: 23.16, display: '23.2 years' },
          { label: 'c2c, 356', value: 21.68, display: '21.7 years' },
        ]}
        note="Office of Rail and Road tables 6313 and 6314. An average hides the mix: a fleet can hold new and very old trains together."
      />
    </Section>

    <Section title="An old fleet can go two ways">
      <P>
        <strong>It can be replaced.</strong> The average age then drops sharply in a year or two. Merseyrail&apos;s went from 42.6 years in March 2022 to 5.0 in March 2026. South Western Railway&apos;s fell from 24.2 to 16.7 in the last year alone, and Chiltern&apos;s from 32.0 to 25.4. When that happens, a large number of similar parts can come free in a short time.
      </P>
      <P>
        <strong>It can be kept.</strong> The average then rises by a year every year. ScotRail&apos;s has done that since March 2022. The contract notices show the choice being made: during 2026 ScotRail published lease extensions for seven classes of train.
      </P>
      <DataTable
        label="ScotRail lease extensions published in 2026"
        head={['Train class', 'Vehicles', 'Owner named in notice', 'Previous end', 'Extended by']}
        right={[1]}
        rows={[
          ['Class 156', '76', 'Angel Trains', '2027', '5 years'],
          ['Class 158', '80', 'Porterbrook', 'March 2030', '3 years'],
          ['Class 170', '102', 'Porterbrook', 'March 2030', '10 years'],
          ['Class 318', '63', 'Eversholt', 'December 2027', '5 years'],
          ['Class 320', '66', 'Eversholt', 'December 2027', '5 years'],
          ['Class 320/4', '36', 'Eversholt', 'December 2027', '5 years'],
          ['Class 334', '120', 'Eversholt', 'December 2030', '4 years'],
        ]}
      />
      <P>
        Together that is 543 vehicles, equal to about half of the 1,037 the regulator counts at ScotRail. Anyone who read only the original end dates would expect those trains, and their parts, to come free from 2027. The leases now run into the 2030s, so those trains will need parts themselves.
      </P>
    </Section>

    <Section title="What that means for reusing parts">
      <P>
        A fleet that is leaving is a supply of parts. A fleet that is staying is a demand for them. The value is in matching the two early enough for someone to inspect the parts before the trains are cut up.
      </P>
      <P>
        Class 158 trains show the opening. Five operators have published separate contracts for them. Northern and Great Western Railway each went to market for the same C6 overhaul, ten months apart. South Western Railway is arranging spares for their bogies. In May 2026 ScotRail extended its lease of 80 vehicles. In June 2026 Transport for Wales published a contract for maintenance ahead of &quot;redelivery&quot;, the work done before leased trains go back to their owner.
      </P>
      <P>
        So one type of train is staying in one place and moving on from another, within weeks. That is the moment when a shared view of parts would pay for itself.
      </P>
      <P>
        The public record at the end of a train&apos;s life is about weight. Angel Trains disposed of 4,138 tonnes in 2025 and recycled about 87% of it. It also reported 25 vehicles off lease in June 2026 that it expected to scrap. Tonnes recycled tells you the metal was kept. It does not tell you which door engines, compressors or seats could have gone to another fleet. Our{' '}
        <Link to="/research/railway-reuse-figures" className="text-gov-blue underline hover:text-gov-blue-dark">guide to reuse figures</Link>{' '}
        explains why that difference matters.
      </P>
    </Section>

    <Section title="A simple way to plan">
      <DataTable
        label="What to do for fleets that are leaving and fleets that are staying"
        head={['', 'Fleet is leaving', 'Fleet is staying']}
        rows={[
          ['Early sign', 'New trains ordered, average age about to fall', 'Lease extended, overhaul contract let'],
          ['Two years before', 'List the parts other fleets still need', 'List the parts that are hard to buy or slow to arrive'],
          ['One year before', 'Agree who inspects, approves and stores them', 'Agree which used parts would be accepted, and on what evidence'],
          ['At the time', 'Remove approved parts before the train goes for scrap', 'Fit them at the next planned overhaul'],
        ]}
      />
      <P>
        The planning periods in this table are our judgement. The dates to put in it are public, and{' '}
        <Link to="/research/rail-contracts-ending-2027-2031" className="text-gov-blue underline hover:text-gov-blue-dark">our list of contracts ending from 2027 to 2031</Link>{' '}
        is a place to start.
      </P>
    </Section>

    <Section title="How we did it">
      <P>
        Fleet ages and vehicle counts come from the Office of Rail and Road for 31 March 2026. The lease extensions come from ScotRail&apos;s own notices on Find a Tender, published in May, July and October 2026. Where a notice gives units of three cars, we multiplied to get vehicles. The end of a lease does not mean a train is withdrawn, as these notices show, so we make no forecast of when any fleet will retire.
      </P>
    </Section>

    <Sources
      items={[
        { href: 'https://dataportal.orr.gov.uk/statistics/infrastructure-and-environment/rail-infrastructure-and-assets/', text: 'Rail infrastructure and assets, tables 6313 and 6314, Office of Rail and Road' },
        { href: 'https://www.find-tender.service.gov.uk/', text: 'ScotRail lease modification notices, Find a Tender, May to October 2026' },
        { href: 'https://angeltrains.co.uk/wp-content/uploads/2026/06/AT-Sustainability-Report-25-26.pdf', text: 'Sustainability Report 2025/26, Angel Trains' },
        { href: 'https://angeltrains.co.uk/wp-content/uploads/2026/08/AT_Investor-Report-July-25-June-26-FINAL-VERSION.pdf', text: 'Investor Report, July 2025 to June 2026, Angel Trains' },
        { href: RAIL_REPO, text: 'Data and scripts for this study' },
      ]}
    />
  </StudyPage>
);

export default TrainFleetAge;
