import React from 'react';
import { Link } from 'react-router-dom';
import { CHART, HBars, Tile } from '../../components/ChartKit';
import { DataTable, P, RAIL_REPO, Section, Sources, StudyPage, railSchema } from '../../components/RailStudy';

const SCHEMA = railSchema(
  'rail-material-pilot',
  'Ballast weighs the most. Relaid rail could save far more carbon',
  'A pilot assessment of four rail materials from public figures. If Britain matched Germany\'s 2025 reuse rates, relaid rail would save about 17 to 42 times the carbon of used ballast. Every input is labelled as evidence or assumption.',
  'rail reuse, ballast reuse, sleeper reuse, relay servicing, remanufacturing, material circularity assessment, embodied carbon, Network Rail, Deutsche Bahn',
);

export const RailMaterialPilot: React.FC = () => (
  <StudyPage
    schema={SCHEMA}
    title="Ballast weighs the most. Relaid rail could save far more carbon"
    lede="Rank railway materials by weight and ballast comes first every time. Rank them by the carbon that reuse could save and the order changes. We tested four materials on public figures to see how much a first assessment can say, and where it has to stop."
  >
    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
      <Tile kpi="9%" label="of ballast bought was used stone, 2025/26" />
      <Tile kpi="0.1%" label="of rail delivered was matched by reused rail, 2024/25" />
      <Tile kpi="140 km" label="of extra train haulage cancels the ballast carbon saving" />
      <Tile kpi="£814" label="saved on each signalling relay serviced" />
    </div>

    <Section title="What if Britain matched Germany?">
      <P>
        A theoretical maximum tells a railway very little. A better test is a rate that another large railway already reaches. Deutsche Bahn publishes how much used ballast, rail and sleepers it put back in track in 2025, so we applied its rates to the quantities Network Rail reports.
      </P>
      <DataTable
        label="Extra reuse and carbon saved each year at German 2025 rates"
        head={['Material', 'Network Rail quantity', 'Reuse now', 'German rate', 'Extra reuse a year', 'Carbon saved, t CO2e']}
        right={[3, 5]}
        rows={[
          ['Ballast', 'About 996,000 t bought, 2025/26', '9.0% used stone', '11.7%', 'About 27,000 t', 'About 120'],
          ['Rail', '89,800 t delivered, 2024/25', '0.1%', '2.0%', 'About 1,750 t', '2,100 to 5,100'],
          ['Sleepers', '375,000 delivered, 2024/25', '300,000 reused, use not stated', '6.1%', 'Up to 23,000', '800 to 1,300'],
        ]}
      />
      <HBars
        title="Carbon saved in a year at German rates, low estimate, t CO2e"
        labelWidth="w-32"
        max={2200}
        rows={[
          { label: 'Rail', value: 2096, display: '2,100' },
          { label: 'Sleepers', value: 807, display: '800' },
          { label: 'Ballast', value: 123, display: '120', color: CHART.amber },
        ]}
        note="Before the carbon used to inspect, repair and move rail and sleepers, which is not published."
      />
      <P>
        On these figures rail saves 17 to 42 times as much carbon as ballast, from about one fifteenth of the tonnage.
      </P>
    </Section>

    <Section title="Why the rail range is so wide">
      <P>
        British Steel&apos;s product declaration puts new rail at 2.94 tonnes of CO2e per tonne at the factory gate. That is the high estimate. Old rail that is not relaid is normally recycled, and the same declaration credits that recycling with 1.74 tonnes. Take the credit away and relaying saves 1.20 tonnes, which is the low estimate. A claim that quotes only the first number more than doubles the benefit.
      </P>
    </Section>

    <Section title="Ballast is about distance">
      <P>
        Government factors give new aggregate 7.8 kg of CO2e per tonne and closed-loop aggregate 3.2 kg, so each tonne of used stone saves about 4.6 kg. Moving a tonne by freight train costs about 0.033 kg for each kilometre. If the used stone travels 140 km further than new stone would, the carbon saving is gone. The case for ballast rests on quarry stone, landfill and cost, and on where the depots are.
      </P>
    </Section>

    <Section title="Relays: money and time, very little carbon">
      <P>
        Unipart reports that servicing 737 used signalling relays for Network Rail saved about £600,000 and 1,121 kg of CO2, and cut lead times from several months to four to six weeks. That is about £814 and 1.5 kg for each relay. A carbon ranking would put relays last. A signalling project waiting for parts would put them first.
      </P>
    </Section>

    <Section title="Repair, recondition or remanufacture?">
      <P>
        The words matter, because they promise different things to the engineer who has to accept the part. The British standard for the process, BS 8887-220, describes remanufacture as bringing a used product to at least its original performance, with a warranty at least equal to a new one. We checked four rail examples against that test, using only what has been published.
      </P>
      <DataTable
        label="Four rail examples tested against the meaning of remanufacture"
        head={['Example', 'What is published', 'What we would call it', 'What would make it remanufacture']}
        rows={[
          ['Train air-conditioning compressors', 'Returned to original factory specification; 98% of returned units suitable', 'Remanufactured, subject to the warranty', 'A published warranty equal to a new compressor'],
          ['Signalling relays', 'Stripped, cleaned, set and tested to industry standards; described as "as-new"', 'Reconditioned', 'A published warranty equal to a new relay'],
          ['Rail', 'Tested, then graded for main line, or for sidings and slow track', 'Reused, sometimes in a lighter duty', 'Not the aim: a lighter duty is a good result'],
          ['Wheelsets', 'Network Rail let a supply and overhaul contract in July 2026', 'Overhauled', 'The overhaul specification, which is not in the notice'],
        ]}
      />
    </Section>

    <Section title="A closer look: compressors">
      <P>
        Green Point UK rebuilds the compressors used in train air conditioning for Siemens Mobility. It had completed more than 200 by December 2024, for Class 185 and Desiro trains. Three things make it work. The units come out at a planned point, before wear sets in. About 98% of those returned are fit to rebuild. Each keeps its original serial number beside a new one, so its history stays with it.
      </P>
      <P>
        What we could not find is the price against new, the carbon saved or the warranty. Those are the questions for the next buyer, and there will be several: our contracts study found seven contracts for heating, cooling and ventilation equipment on trains, held by four buyers, ending from 2027 to 2031.
      </P>
    </Section>

    <Section title="How sure are we?">
      <DataTable
        label="Main inputs and how they are labelled"
        head={['Input', 'Label', 'What would change the answer']}
        rows={[
          ['Quantities bought, delivered and reused', 'Evidence, from annual reports', 'Ballast and rail figures are for different years'],
          ['Used stone is half of the blend', 'Evidence, from the annual report', 'The real mix by job; it is a limit in the notice'],
          ['Rail weighs 60 kg per metre', 'Assumption', 'Older, lighter rail would make today\'s reuse smaller still'],
          ['Germany\'s rate is possible here', 'Judgement', 'Approval by track type, rail condition and depot capacity'],
          ['Carbon to reprofile and move rail', 'Unknown', 'A works record from any reprofiling plant'],
          ['Price of approved used rail in Britain', 'Unknown', 'Sweden lists used 60E1 rail at about 40% of new'],
        ]}
      />
      <P>
        The order of the three materials does not depend on fine detail. Even the low estimate for rail is 17 times the ballast figure.
      </P>
    </Section>

    <Section title="What to ask next">
      <P>
        Tonnes are easy to count, so they tend to set the agenda. We would record four things for every material before ranking it: tonnes, money, carbon and lead time. Then we would ask the people who approve, store and refit the material what stops the next tonne being used. Our study of{' '}
        <Link to="/research/railway-reuse-figures" className="text-gov-blue underline hover:text-gov-blue-dark">railway reuse figures</Link>{' '}
        covers how to read the published rates, and the{' '}
        <Link to="/research/rail-contracts-ending-2027-2031" className="text-gov-blue underline hover:text-gov-blue-dark">contracts study</Link>{' '}
        shows when buyers can act.
      </P>
    </Section>

    <Sources
      items={[
        { href: 'https://www.networkrail.co.uk/wp-content/uploads/2025/07/Network-Rail-Limited-ARA-2025.pdf', text: 'Annual Report and Accounts 2025, Network Rail: rail and sleepers delivered and reused' },
        { href: 'https://www.networkrail.co.uk/wp-content/uploads/2023/07/Network-Rail-Annual-Report-and-Accounts-2026.pdf', text: 'Annual Report and Accounts 2026, Network Rail: blended ballast' },
        { href: 'https://ibir.deutschebahn.com/2025/en/sustainability-statement/resource-use-and-circular-economy-esrs-e5/', text: 'Integrated Report 2025, resource use and circular economy, Deutsche Bahn' },
        { href: 'https://www.britishsteel.co.uk/wp-content/uploads/2026/07/British-Steel-Rails-and-Sections-EPD-2026.pdf', text: 'Rails and Sections Environmental Product Declaration, British Steel, July 2026' },
        { href: 'https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-2026', text: 'Greenhouse gas reporting: conversion factors 2026, UK Government' },
        { href: 'https://www.unipart.com/case-study/maximising-value-with-circular-relay-servicing-for-network-rail/', text: 'Circular relay servicing for Network Rail, Unipart' },
        { href: 'https://acrjournal.uk/news/green-point-keeping-train-fleet-on-track', text: 'Green Point keeping train fleet on track, ACR Journal, 4 December 2024' },
        { href: 'https://www.networkrail.co.uk/stories/recycling-recovered-railway-materials-at-our-whitemoor-facility/', text: 'Recycling recovered railway materials at Whitemoor, Network Rail' },
        { href: 'https://knowledge.bsigroup.com/products/design-for-manufacture-assembly-disassembly-and-end-of-life-processing-made-the-process-of-remanufacture-specification', text: 'BS 8887-220, the process of remanufacture, BSI' },
        { href: RAIL_REPO, text: 'The calculation, with every input and its label' },
      ]}
    />
  </StudyPage>
);

export default RailMaterialPilot;
