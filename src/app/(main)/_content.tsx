"use client"

import Decimal from "decimal.js"
import { useEffect, useLayoutEffect, useState } from "react"

const MS_PER_GREGORIAN_YEAR = new Decimal(365.2425).mul(24 * 60 * 60 * 1000)

// 1999-09-15 11:59, taken as UTC+10 (Melbourne, before daylight saving starts).
const BIRTHDAY = new Decimal(Date.UTC(1999, 8, 15, 11, 59)).minus(10 * 60 * 60 * 1000)

function calculateAge() {
	return new Decimal(Date.now()).sub(BIRTHDAY).div(MS_PER_GREGORIAN_YEAR)
}

// The terminal recording is 1360x480, but everything it ever draws stays inside `content`;
// the rest of the frame is flat background. The banner shows just that region, so the
// output is never cut off, sits larger on small screens, and lines up with the text below.
const BANNER = {
	src: "/assets/banner.gif",
	width: 1360,
	height: 480,
	background: "#0c191f",
	content: { x: 170, y: 4, width: 1030, height: 374 },
}

/** The age exactly as shown on the page. Its last digit changes about every 3.2 seconds. */
function formatAge() {
	return calculateAge().toFixed(7)
}

export default function HomeContent() {
	const [age, setAge] = useState<string | null>(null)

	useLayoutEffect(() => {
		// eslint-disable-next-line react-hooks/set-state-in-effect
		setAge(formatAge())
	}, [])

	useEffect(() => {
		// Checking a few times a second is plenty. The state is the formatted text, and React
		// skips the re-render when it has not changed, so the page only updates when a digit
		// actually ticks over instead of on every animation frame.
		const interval = setInterval(() => setAge(formatAge()), 200)
		return () => clearInterval(interval)
	}, [])

	return (
		<div className="min-h-screen">
			<div className="border-b" style={{ backgroundColor: BANNER.background }}>
				<div className="container mx-auto px-4 py-4">
					<div
						className="relative w-full overflow-hidden"
						style={{
							maxWidth: BANNER.content.width,
							aspectRatio: `${BANNER.content.width} / ${BANNER.content.height}`,
						}}
					>
						<img
							src={BANNER.src}
							className="absolute block h-auto max-w-none"
							style={{
								width: `${(BANNER.width / BANNER.content.width) * 100}%`,
								left: `${(-BANNER.content.x / BANNER.content.width) * 100}%`,
								top: `${(-BANNER.content.y / BANNER.content.height) * 100}%`,
							}}
							width={BANNER.width}
							height={BANNER.height}
							alt="Terminal animation: fastfetch running on archpower, an IBM Power 8284-22A with Arch POWER"
						/>
					</div>
				</div>
			</div>

			<div className="container mx-auto px-4 py-10 text-shadow-lg/30">
				<h1 className="text-left text-5xl mb-6">Gday, welcome to my website!</h1>

				<div className="max-w-prose space-y-4">
					<p>There isn&apos;t much here other than random stuff that I believe should be documented on the internet.</p>
					<p>
						I&apos;m <u className="decoration-solid decoration-theme-fg-2">{age ?? "..."}</u> years old, a proud Aussie, and I love my country.
					</p>
					<p>I love owning my own equipment, running and managing servers, hosting Tor relays, and seeding torrents.</p>
					<p>
						I also run{" "}
						<a href="https://exuael.com/" className="underline" target="_blank" rel="noopener">Exuael</a>, where you can deploy KVM VPSes on Proxmox in Melbourne. Boot
						your own ISO and pay per second.
					</p>
					<p>
						This website and the tiling animation were forked from{" "}
						<a href="https://rafa-br34.dev/" className="underline" target="_blank" rel="noopener">rafa-br34.dev</a> (awesome person btw).
					</p>
					<p>
						Reach out on Discord if you want, I&apos;m chronically online and will respond there: <code>Exulan</code>
					</p>
				</div>
			</div>
		</div>
	)
}
