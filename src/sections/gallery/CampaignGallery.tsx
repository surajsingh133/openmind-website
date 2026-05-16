"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Image from "next/image";

// Use real campaign images from public/images/campaigns
const sourceImages = [
	{
		id: 1,
		title: "Rally & Outreach",
		description: "High-energy rallies and voter outreach in key constituencies.",
		src: "/images/campaigns/Campaign1.jpeg",
	},
	{
		id: 2,
		title: "Ground Operations",
		description: "Field teams executing booth-level engagement and voter mobilisation.",
		src: "/images/campaigns/Campaign2.jpeg",
	},
	{
		id: 3,
		title: "Training & Strategy",
		description: "Team training, strategy workshops and planning sessions.",
		src: "/images/campaigns/Campaign3.jpeg",
	},
];

// To enable smooth infinite feeling, build slides by repeating the set twice
const placeholders = Array.from({ length: sourceImages.length * 2 }).map((_, i) => {
	const s = sourceImages[i % sourceImages.length];
	return { ...s, uid: `${s.id}-${i}` };
});

export function CampaignGallery() {
	const containerRef = useRef<HTMLDivElement | null>(null);
	const slidesRef = useRef<Array<HTMLDivElement | null>>([]);
	const [active, setActive] = useState(0);
	const autoplayRef = useRef<number | null>(null);
	const AUTOPLAY_MS = 3800;

	const scrollToIndex = useCallback(
		(index: number, smooth = true) => {
			const container = containerRef.current;
			const slide = slidesRef.current[index];
			if (!container || !slide) return;
			const offset = slide.offsetLeft - (container.clientWidth - slide.clientWidth) / 2;
			container.scrollTo({ left: offset, behavior: smooth ? "smooth" : "auto" });
		},
		[]
	);

	const advance = useCallback(() => {
		setActive((prev) => {
			const next = (prev + 1) % placeholders.length;
			scrollToIndex(next);
			return next;
		});
	}, [scrollToIndex]);

	useEffect(() => {
		// start autoplay
		autoplayRef.current = window.setInterval(advance, AUTOPLAY_MS);
		return () => {
			if (autoplayRef.current) window.clearInterval(autoplayRef.current);
		};
	}, [advance]);

	useEffect(() => {
		const container = containerRef.current;
		if (!container) return;

		let ticking = false;
		const onScroll = () => {
			if (ticking) return;
			window.requestAnimationFrame(() => {
				const center = container.scrollLeft + container.clientWidth / 2;
				let nearest = 0;
				let nearestDist = Infinity;
				slidesRef.current.forEach((slide, idx) => {
					if (!slide) return;
					const slideCenter = slide.offsetLeft + slide.clientWidth / 2;
					const dist = Math.abs(center - slideCenter);
					if (dist < nearestDist) {
						nearestDist = dist;
						nearest = idx;
					}
				});
				setActive(nearest);
				ticking = false;
			});
			ticking = true;
		};

		container.addEventListener("scroll", onScroll, { passive: true });
		// initial center
		scrollToIndex(active, false);

		return () => container.removeEventListener("scroll", onScroll);
	}, [scrollToIndex, active]);

	const onMouseEnter = () => {
		if (autoplayRef.current) {
			window.clearInterval(autoplayRef.current);
			autoplayRef.current = null;
		}
	};
	const onMouseLeave = () => {
		if (!autoplayRef.current) autoplayRef.current = window.setInterval(advance, AUTOPLAY_MS);
	};

	const prev = () => {
		setActive((prevIdx) => {
			const next = (prevIdx - 1 + placeholders.length) % placeholders.length;
			scrollToIndex(next);
			return next;
		});
	};

	const next = () => {
		setActive((prevIdx) => {
			const next = (prevIdx + 1) % placeholders.length;
			scrollToIndex(next);
			return next;
		});
	};

	return (
		<section id="campaign-gallery" className="section-spacing relative overflow-hidden">
			<div className="container-site relative z-10">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.3 }}
					transition={{ duration: 0.6 }}
				>
					<SectionHeading
						title="Campaign Gallery"
						description="Ground execution, voter engagement, training programs, and campaign activities across multiple regions."
						align="center"
						className="mx-auto"
					/>
				</motion.div>

				<div className="relative mt-10">
					{/* Slider viewport */}
					<div
						ref={containerRef}
						onMouseEnter={onMouseEnter}
						onMouseLeave={onMouseLeave}
						className="no-scrollbar relative overflow-x-auto scroll-smooth px-6 md:px-12"
						style={{ scrollSnapType: "x mandatory" as const }}
					>
						<div className="flex gap-6 md:gap-8">
							{placeholders.map((p, idx) => (
								<div
									key={p.uid}
									ref={(el) => {
										slidesRef.current[idx] = el;
									}}
									className="relative shrink-0 overflow-hidden rounded-xl shadow-lg"
									style={{
										scrollSnapAlign: "center",
										width: "min(980px, 82vw)",
									}}
								>
									<div className="relative block h-[420px] md:h-[480px] min-w-full overflow-hidden bg-slate-100">
										<Image
											src={p.src}
											alt={p.title}
											fill
											sizes="(min-width:1024px) 980px, (min-width:768px) 70vw, 90vw"
											className="object-cover"
										/>
									</div>

									<div className="p-4">
										<h3 className="text-lg md:text-xl font-semibold text-navy">{p.title}</h3>
										<p className="mt-1 text-sm md:text-base text-foreground-muted">{p.description}</p>
									</div>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
