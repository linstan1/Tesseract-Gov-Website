import React from 'react';
import { Link } from 'react-router-dom';
import { HBars, Tile } from '../../components/ChartKit';
import { DataTable, Ext, P, RAIL_REPO, Section, Sources, StudyPage, railSchema } from '../../components/RailStudy';

const SCHEMA = railSchema(
  'rail-contracts-ending-2027-2031',
  '241 rail contracts end by 2031. Each is a chance to ask for reuse',
  'We read 225,196 UK procurement processes and found 241 contracts for physical railway assets in Great Britain with a stated end date from 2027 to 2031. 101 of them cover trains, train parts and the equipment that looks after them.',
  'railway procurement, circular economy, rolling stock overhaul, component reuse, Find a Tender, wheelsets, HVAC, sleepers',
);

export const RailContractsCalendar: React.FC = () => (
  <StudyPage
    schema={SCHEMA}
    title="241 rail contracts end by 2031. Each is a chance to ask for reuse"
    lede="We read 225,196 UK procurement processes published between January 2021 and December 2026. In them we found 241 contracts for physical railway assets in Great Britain with a stated end date from 2027 to 2031. 101 of those cover trains, train parts and the equipment that looks after them."
  >
    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
      <Tile kpi="241" label="contracts with a stated end date from 2027 to 2031" />
      <Tile kpi="101" label="cover trains, parts and maintenance equipment" />
      <Tile kpi="84" label="already pay for maintenance, repair or overhaul" />
      <Tile kpi="6 of 714" label="notices outside waste contracts mention reuse, recycling or the circular economy" />
    </div>

    <Section title="Why the end date matters">
      <P>
        A buyer can ask for overhauled parts, a take-back service or a condition record when a contract is being written. Once it is signed, the same request becomes a change to agree with the supplier. So the end date tells you when the next easy opening comes, and how long there is to prepare for it.
      </P>
      <P>
        Preparation takes time in rail. A reused part has to be inspected, approved for its next use and matched to a buyer. If a wheelset contract ends in 2030, the work of finding out which used parts are good enough has to start well before then.
      </P>
      <HBars
        title="Contracts for physical railway assets, by stated end year"
        labelWidth="w-16"
        rows={[
          { label: '2027', value: 64, display: '64' },
          { label: '2028', value: 56, display: '56' },
          { label: '2029', value: 36, display: '36' },
          { label: '2030', value: 50, display: '50' },
          { label: '2031', value: 35, display: '35' },
        ]}
        note="241 contracts. This is a minimum, because many notices state no end date."
      />
    </Section>

    <Section title="What is coming up">
      <P>
        Stations and buildings make up the largest single group, with 61 contracts, most of them for building works. Trains are different. Their parts are bought and overhauled again and again, and that is where a used part has the clearest route back into service.
      </P>
      <HBars
        title="The 101 train contracts, by what they cover"
        labelWidth="w-56"
        rows={[
          { label: 'Whole-train overhaul and maintenance', value: 22, display: '22' },
          { label: 'Electrical, batteries, lighting and control', value: 15, display: '15' },
          { label: 'Brakes, air systems, filters and general spares', value: 14, display: '14' },
          { label: 'Wheelsets, bogies and dampers', value: 13, display: '13' },
          { label: 'Doors and inter-car barriers', value: 9, display: '9' },
          { label: 'Track machines, wagons and road-rail plant', value: 8, display: '8' },
          { label: 'Heating, cooling and ventilation', value: 7, display: '7' },
          { label: 'Workshop and depot equipment', value: 5, display: '5' },
          { label: 'Trains bought or leased', value: 4, display: '4' },
          { label: 'Seats, windscreens and body', value: 4, display: '4' },
        ]}
      />
      <P>
        Track materials appear less often. Four sleeper contracts end in 2029 and 2030, covering composite, timber and concrete. All four are for buying sleepers.
      </P>
    </Section>

    <Section title="The same part, bought separately">
      <P>
        The government&apos;s rolling stock and infrastructure strategy for Great British Railways describes the problem: &quot;Operators, maintainers and fleet managers often procure, manage and hold materials separately, even when components, demand patterns and risks are shared.&quot; The contracts show where that happens.
      </P>
      <DataTable
        label="Part families bought by more than one organisation"
        head={['Part family', 'Contracts', 'Buyers', 'Examples and stated end dates']}
        right={[1, 2]}
        rows={[
          ['Electrical, batteries, lighting and control', '15', '7', 'Class 465 static converter overhaul, Southeastern, 2028. Class 387 LED lights, Great Western Railway, February 2028'],
          ['Wheelsets, bogies and dampers', '13', '5', 'Mk4 wheelset overhaul, LNER, February 2028. Fleet-wide wheelsets, Network Rail, July 2031'],
          ['Brakes, air systems, filters and general spares', '14', '5', 'Spares for Classes 323 and 170, Northern, August 2030. Filters, Chiltern, September 2031'],
          ['Heating, cooling and ventilation', '7', '4', 'HVAC repair and overhaul, Great Western Railway, November 2027. HVAC for Classes 170 and 158, Northern, September 2029'],
          ['Doors and inter-car barriers', '9', '2', 'New saloon doors for 1992 Tube Stock, London Underground, May 2028'],
        ]}
      />
      <P>
        Heating and cooling units are a good place to look first. Four buyers have seven contracts between them, and all seven are for maintenance, repair or overhaul rather than buying new. The work of taking a unit out, fixing it and putting it back is already being paid for. What is missing from public view is whether a unit repaired for one fleet could serve another.
      </P>
    </Section>

    <Section title="What buyers say about reuse">
      <P>
        We also looked at the wording of 714 notices outside waste contracts, whatever their end date. Repair, overhaul or refurbishment is mentioned in 202 of them. Reuse, recycling or the circular economy is mentioned in 6.
      </P>
      <P>
        That gap needs reading with care. Half of these notices are shorter than 137 words, and the full requirement sits in tender documents we did not read. Among the 161 notices of 300 words or more, 2 used the wording. So this measures what a supplier sees first, and says nothing about the detailed specification.
      </P>
      <P>
        The practice is also ahead of the vocabulary. In November 2026 TransPennine Express published a £390,466 contract for refurbished ticket gates at Manchester Piccadilly, covering their purchase, refurbishment and installation. That is a reuse contract, and the word reuse does not appear in the notice.
      </P>
    </Section>

    <Section title="How we did it">
      <P>
        We started from the Open Contracting copy of Find a Tender: 225,196 processes, of which 3,853 came from rail buyers in Great Britain, including Transport for London and the city metros. Written rules picked 1,384 that looked like physical assets. A language model then read them again without seeing the first answer, and we kept the 814 where both agreed on the subject.
      </P>
      <P>
        We removed fuel, cancelled notices and repeats, which left 732. Of those, 263 had a stated end date from 2027 to 2031. We read every one of those titles and took out 22 that did not belong, such as cleaning, vegetation surveys and road vehicles. Three were ScotRail train leases whose notices give an end date and then say the lease has been extended beyond it. We cover those in{' '}
        <Link to="/research/train-fleet-age-reuse" className="text-gov-blue underline hover:text-gov-blue-dark">our study of fleet age</Link>.
      </P>
      <P>
        End dates are the ones buyers stated. Many contracts carry options to extend, and 119 of the 241 were still planned when we read them, so some dates will move. The full list, with the notice reference for each contract, is in <Ext href={RAIL_REPO}>the open repository</Ext>.
      </P>
    </Section>

    <Sources
      items={[
        { href: 'https://data.open-contracting.org/en/publication/41', text: 'UK Find a Tender data, Open Contracting Partnership Data Registry, 2021 to 2026. Contains public sector information licensed under the Open Government Licence v3.0' },
        { href: 'https://assets.publishing.service.gov.uk/media/6aba4b47997a4b2950ccefc0/gbr-rolling-stock-infrastructure-strategy.pdf', text: 'Rolling Stock and Infrastructure Strategy, section 4.3, September 2026' },
        { href: RAIL_REPO, text: 'Data and scripts for this study' },
      ]}
    />
  </StudyPage>
);

export default RailContractsCalendar;
