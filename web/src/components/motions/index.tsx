import {
  AiBoxCardDemo,
  BorderBeamDemo,
  FloatingDrawerDemo,
  MorphingCardDemo,
  SmoothAccordionDemo,
  SpotlightCardDemo,
  StaggerListDemo,
  Tilted3DCardDemo
} from './LayoutSurfaceMotions'
import {
  AsyncProgressToastDemo,
  MagneticButtonDemo,
  NumberTickerDemo,
  ShimmerCtaDemo,
  SpringControlsDemo,
  TextScrambleDemo,
  TextShimmerDemo,
  TypewriterStreamDemo
} from './ControlTextMotions'
import {
  AiThoughtPulseDemo,
  AnimatedBeamDemo,
  AuroraBgDemo,
  DarkBigscreenDemo,
  EdgeFadeMarqueeDemo,
  MultiLoadersDemo,
  SkeletonShimmerDemo,
  StatusBeaconDemo
} from './LoadingBgMotions'

interface MotionPreviewStageProps {
  motionId: string
  onOpenBigscreen?: () => void
}

export function MotionPreviewStage({ motionId, onOpenBigscreen }: MotionPreviewStageProps) {
  switch (motionId) {
    case 'floating-drawer':
      return <FloatingDrawerDemo />
    case 'stagger-list':
      return <StaggerListDemo />
    case 'morphing-card':
      return <MorphingCardDemo />
    case 'smooth-accordion':
      return <SmoothAccordionDemo />
    case 'border-beam':
      return <BorderBeamDemo />
    case 'spotlight-card':
      return <SpotlightCardDemo />
    case 'tilted-3d-card':
      return <Tilted3DCardDemo />
    case 'ai-box-stream':
      return <AiBoxCardDemo />
    case 'magnetic-button':
      return <MagneticButtonDemo />
    case 'shimmer-cta':
      return <ShimmerCtaDemo />
    case 'spring-controls':
      return <SpringControlsDemo />
    case 'button-progress-toast':
      return <AsyncProgressToastDemo />
    case 'number-ticker':
      return <NumberTickerDemo />
    case 'text-shimmer':
      return <TextShimmerDemo />
    case 'text-scramble':
      return <TextScrambleDemo />
    case 'typewriter-stream':
      return <TypewriterStreamDemo />
    case 'ai-thought-pulse':
      return <AiThoughtPulseDemo />
    case 'multi-loaders':
      return <MultiLoadersDemo />
    case 'skeleton-shimmer':
      return <SkeletonShimmerDemo />
    case 'pulse-tabular-kpi':
      return <StatusBeaconDemo />
    case 'dark-bigscreen':
      return <DarkBigscreenDemo onOpenBigscreen={onOpenBigscreen} />
    case 'aurora-bg':
      return <AuroraBgDemo />
    case 'edge-fade-marquee':
      return <EdgeFadeMarqueeDemo />
    case 'animated-beam':
      return <AnimatedBeamDemo />
    default:
      return null
  }
}
