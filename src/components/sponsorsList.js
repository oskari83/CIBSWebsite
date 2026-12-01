import Image from 'next/image'
import './sponsorsList.css'

import barclays_img from '../../public/resources/sponsors/barclays.webp'
import standard_chartered_img from '../../public/resources/sponsors/standard_chartered.webp'
import houlihan_lokey_img from '../../public/resources/sponsors/houlihan_lokey.webp'
import evercore_img from '../../public/resources/sponsors/evercore.webp'
import pimco_img from '../../public/resources/sponsors/pimco.webp'
import deshaw_img from '../../public/resources/sponsors/deshaw.webp'
import appian_img from '../../public/resources/sponsors/appian.webp'
import pjt_img from '../../public/resources/sponsors/pjt.webp'
import jane_street_img from '../../public/resources/sponsors/jane_street.webp'

const SPONSOR_TIERS = [
	{
		title: 'Gold Sponsors',
		titleClass: 'gold-sponsors-name',
		containerClass: 'sponsors-box-outer-gold',
		sponsors: [
			{
				name: 'Barclays',
				logo: barclays_img,
				url: 'https://home.barclays/',
				maxWidth: '190px',
				maxHeight: '56px',
			},
			{
				name: 'Standard Chartered',
				logo: standard_chartered_img,
				url: 'https://www.sc.com/',
				maxWidth: '190px',
				maxHeight: '66px',
			},
			{
				name: 'Houlihan Lokey',
				logo: houlihan_lokey_img,
				url: 'https://hl.com/',
				maxWidth: '200px',
				maxHeight: '54px',
			},
			{
				name: 'Evercore',
				logo: evercore_img,
				url: 'https://www.evercore.com/',
				maxWidth: '190px',
				maxHeight: '50px',
			},
			{
				name: 'PIMCO',
				logo: pimco_img,
				url: 'https://www.pimco.com/',
				maxWidth: '160px',
				maxHeight: '38px',
			},
		],
	},
	{
		title: 'Silver Sponsors',
		titleClass: 'silver-sponsors-name',
		containerClass: 'sponsors-box-outer-silver',
		sponsors: [
			{
				name: 'D. E. Shaw & Co',
				logo: deshaw_img,
				url: 'https://www.deshaw.com/',
				maxWidth: '190px',
				maxHeight: '54px',
			},
		],
	},
	{
		title: 'Bronze Sponsors',
		titleClass: 'bronze-sponsors-name',
		containerClass: 'sponsors-box-outer-bronze',
		sponsors: [
			{
				name: 'Appian Capital Advisory',
				logo: appian_img,
				url: 'https://appiancapitaladvisory.com/',
				maxWidth: '185px',
				maxHeight: '62px',
			},
			{
				name: 'PJT Partners',
				logo: pjt_img,
				url: 'https://www.pjtpartners.com/',
				maxWidth: '110px',
				maxHeight: '60px',
			},
			{
				name: 'Jane Street',
				logo: jane_street_img,
				url: 'https://www.janestreet.com/',
				maxWidth: '180px',
				maxHeight: '50px',
			},
		],
	},
]

export default function SponsorsList() {
	return (
		<>
			{SPONSOR_TIERS.map((tier) => (
				<div key={tier.title}>
					<div className={tier.titleClass}>{tier.title}</div>
					<div className='thinLine'></div>

					<div className={tier.containerClass}>
						{tier.sponsors.map((sponsor) => (
							<a
								key={sponsor.name}
								href={sponsor.url}
								target='_blank'
								rel='noopener noreferrer'
								className='sponsor-logo-link'
								aria-label={sponsor.name}
								title={sponsor.name}
							>
								<div
									className='sponsor-logo-inner'
									style={{
										maxWidth: sponsor.maxWidth,
										maxHeight: sponsor.maxHeight,
									}}
								>
									<Image
										src={sponsor.logo}
										alt={`${sponsor.name} logo`}
										fill
										style={{ objectFit: 'contain' }}
										sizes='(max-width: 610px) 160px, 220px'
										loading='lazy'
										decoding='async'
									/>
								</div>
							</a>
						))}
					</div>
				</div>
			))}
		</>
	)
}
