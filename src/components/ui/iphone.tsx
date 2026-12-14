import { cn } from "@/lib/utils"
import Image from "next/image"
import { useId, type HTMLAttributes, type ReactNode } from "react"

const PHONE_WIDTH = 433
const PHONE_HEIGHT = 882
const SCREEN_X = 21.25
const SCREEN_Y = 19.25
const SCREEN_WIDTH = 389.5
const SCREEN_HEIGHT = 843.5
const SCREEN_RADIUS = 55.75

// Calculated percentages
const LEFT_PCT = (SCREEN_X / PHONE_WIDTH) * 100
const TOP_PCT = (SCREEN_Y / PHONE_HEIGHT) * 100
const WIDTH_PCT = (SCREEN_WIDTH / PHONE_WIDTH) * 100
const HEIGHT_PCT = (SCREEN_HEIGHT / PHONE_HEIGHT) * 100
const RADIUS_H = (SCREEN_RADIUS / SCREEN_WIDTH) * 100
const RADIUS_V = (SCREEN_RADIUS / SCREEN_HEIGHT) * 100

export interface IphoneProps extends HTMLAttributes<HTMLDivElement> {
  src?: string
  videoSrc?: string
  children?: ReactNode
}

export function Iphone({
  src,
  videoSrc,
  className,
  style,
  children,
  ...props
}: IphoneProps) {
  const rawId = useId().replace(/:/g, "")
  const maskId = `iphone-screen-${rawId}`
  const hasVideo = !!videoSrc
  const hasChildren = children != null && children !== false
  const hasMedia = hasVideo || !!src || hasChildren

  return (
    <div
      className={cn(
        "relative inline-block w-full align-middle leading-none drop-shadow-[0_18px_36px_rgba(0,0,0,0.18)]",
        className
      )}
      style={{
        aspectRatio: `${PHONE_WIDTH}/${PHONE_HEIGHT}`,
        ...style,
      }}
      {...props}
    >
      {hasVideo && (
        <div
          className="pointer-events-none absolute z-0 overflow-hidden"
          style={{
            left: `${LEFT_PCT}%`,
            top: `${TOP_PCT}%`,
            width: `${WIDTH_PCT}%`,
            height: `${HEIGHT_PCT}%`,
            borderRadius: `${RADIUS_H}% / ${RADIUS_V}%`,
          }}
        >
          <video
            className="block size-full object-cover"
            src={videoSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
          />
        </div>
      )}

      {hasChildren && (
        <div
          className="@container absolute z-0 overflow-hidden bg-card text-card-foreground"
          style={{
            left: `${LEFT_PCT}%`,
            top: `${TOP_PCT}%`,
            width: `${WIDTH_PCT}%`,
            height: `${HEIGHT_PCT}%`,
            borderRadius: `${RADIUS_H}% / ${RADIUS_V}%`,
          }}
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex h-[7%] items-center justify-between px-[7.5%] text-[3.8cqw] leading-none font-semibold tracking-tight">
            <span>9:41</span>
            <span className="flex items-center gap-[0.35em]">
              <SignalIcon />
              <WifiIcon />
              <BatteryIcon />
            </span>
          </div>
          <div className="size-full overflow-y-auto">
            <div className="flex min-h-full w-full items-center justify-center px-[7%] pt-[14%] pb-[9%]">
              <div className="flex w-full max-w-full min-w-0 justify-center">
                {children}
              </div>
            </div>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-[1.2%] z-10 flex justify-center">
            <div className="h-[1.7cqw] w-[34%] rounded-full bg-card" />
          </div>
        </div>
      )}

      {!hasVideo && src && !hasChildren && (
        <div
          className="pointer-events-none absolute z-0 overflow-hidden"
          style={{
            left: `${LEFT_PCT}%`,
            top: `${TOP_PCT}%`,
            width: `${WIDTH_PCT}%`,
            height: `${HEIGHT_PCT}%`,
            borderRadius: `${RADIUS_H}% / ${RADIUS_V}%`,
          }}
        >
          <Image
            width={PHONE_WIDTH}
            height={PHONE_HEIGHT}
            src={src}
            alt=""
            className="block size-full object-cover object-top"
          />
        </div>
      )}

      <svg
        viewBox={`0 0 ${PHONE_WIDTH} ${PHONE_HEIGHT}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute inset-0 z-10 size-full"
        style={{ transform: "translateZ(0)" }}
      >
        <g mask={hasMedia ? `url(#${maskId})` : undefined}>
          <path
            d="M2 73C2 32.6832 34.6832 0 75 0H357C397.317 0 430 32.6832 430 73V809C430 849.317 397.317 882 357 882H75C34.6832 882 2 849.317 2 809V73Z"
            className="fill-card stroke-card-foreground/25"
            strokeWidth={2}
          />
          <path
            d="M0 171C0 170.448 0.447715 170 1 170H3V204H1C0.447715 204 0 203.552 0 203V171Z"
            className="fill-[#3a3a3c]"
          />
          <path
            d="M1 234C1 233.448 1.44772 233 2 233H3.5V300H2C1.44772 300 1 299.552 1 299V234Z"
            className="fill-[#3a3a3c]"
          />
          <path
            d="M1 319C1 318.448 1.44772 318 2 318H3.5V385H2C1.44772 385 1 384.552 1 384V319Z"
            className="fill-[#3a3a3c]"
          />
          <path
            d="M430 279H432C432.552 279 433 279.448 433 280V384C433 384.552 432.552 385 432 385H430V279Z"
            className="fill-[#3a3a3c]"
          />
          <path
            d="M6 74C6 35.3401 37.3401 4 76 4H356C394.66 4 426 35.3401 426 74V808C426 846.66 394.66 878 356 878H76C37.3401 878 6 846.66 6 808V74Z"
            className="fill-[#0a0a0a]"
          />
        </g>

        <path
          d="M174 5H258V5.5C258 6.60457 257.105 7.5 256 7.5H176C174.895 7.5 174 6.60457 174 5.5V5Z"
          className="fill-[#3a3a3c]"
        />

        <path
          d={`M${SCREEN_X} 75C${SCREEN_X} 44.2101 46.2101 ${SCREEN_Y} 77 ${SCREEN_Y}H355C385.79 ${SCREEN_Y} 410.75 44.2101 410.75 75V807C410.75 837.79 385.79 862.75 355 862.75H77C46.2101 862.75 ${SCREEN_X} 837.79 ${SCREEN_X} 807V75Z`}
          className="fill-[#111113] stroke-[#111113] stroke-[0.5]"
          mask={hasMedia ? `url(#${maskId})` : undefined}
        />

        <path
          d="M154 48.5C154 38.2827 162.283 30 172.5 30H259.5C269.717 30 278 38.2827 278 48.5C278 58.7173 269.717 67 259.5 67H172.5C162.283 67 154 58.7173 154 48.5Z"
          className="fill-black"
        />
        <path
          d="M249 48.5C249 42.701 253.701 38 259.5 38C265.299 38 270 42.701 270 48.5C270 54.299 265.299 59 259.5 59C253.701 59 249 54.299 249 48.5Z"
          className="fill-[#1c1c1e]"
        />
        <path
          d="M254 48.5C254 45.4624 256.462 43 259.5 43C262.538 43 265 45.4624 265 48.5C265 51.5376 262.538 54 259.5 54C256.462 54 254 51.5376 254 48.5Z"
          className="fill-[#0a0a0c]"
        />

        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse">
            <rect
              x="0"
              y="0"
              width={PHONE_WIDTH}
              height={PHONE_HEIGHT}
              fill="white"
            />
            <rect
              x={SCREEN_X}
              y={SCREEN_Y}
              width={SCREEN_WIDTH}
              height={SCREEN_HEIGHT}
              rx={SCREEN_RADIUS}
              ry={SCREEN_RADIUS}
              fill="black"
            />
          </mask>
          <clipPath id="roundedCorners">
            <rect
              x={SCREEN_X}
              y={SCREEN_Y}
              width={SCREEN_WIDTH}
              height={SCREEN_HEIGHT}
              rx={SCREEN_RADIUS}
              ry={SCREEN_RADIUS}
            />
          </clipPath>
        </defs>
      </svg>
    </div>
  )
}

function SignalIcon() {
  return (
    <svg viewBox="0 0 17 12" className="h-[0.85em] w-auto" aria-hidden="true">
      <rect x="0" y="7.5" width="3" height="4.5" rx="0.6" fill="currentColor" />
      <rect x="4.6" y="5" width="3" height="7" rx="0.6" fill="currentColor" />
      <rect
        x="9.2"
        y="2.5"
        width="3"
        height="9.5"
        rx="0.6"
        fill="currentColor"
      />
      <rect x="13.8" y="0" width="3" height="12" rx="0.6" fill="currentColor" />
    </svg>
  )
}

function WifiIcon() {
  return (
    <svg viewBox="0 0 16 12" className="h-[0.85em] w-auto" aria-hidden="true">
      <path
        d="M8 9.7a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z"
        fill="currentColor"
      />
      <path
        d="M3.4 7.15a6.5 6.5 0 0 1 9.2 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M1 4.55a9.9 9.9 0 0 1 14 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  )
}

function BatteryIcon() {
  return (
    <svg viewBox="0 0 28 13" className="h-[0.95em] w-auto" aria-hidden="true">
      <rect
        x="0.6"
        y="0.6"
        width="23"
        height="11.8"
        rx="3.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <rect
        x="2.2"
        y="2.2"
        width="19.8"
        height="8.6"
        rx="1.6"
        fill="currentColor"
      />
      <path d="M25.2 4.4v4.2a2.1 2.1 0 0 0 0-4.2Z" fill="currentColor" />
    </svg>
  )
}
