'use client';
import { cn } from '../../lib/utils';
import { autoUpdate, flip, offset, shift, useFloating } from '@floating-ui/react-dom';
import {
  useDisclosure,
  useInputState,
  useLocalStorage,
  useOs,
  useTimeout,
  useWindowEvent,
} from '@mantine/hooks';
import { useHotkey } from '@tanstack/react-hotkeys';
import { buttonVariants } from '../ui/button';
import FluidTabs from '../ui/navigation/fluid-tabs';
import {
  PopoverForm,
  PopoverFormSuccess,
} from '../ui/popover-form';
import {
  CornerDownRightIcon,
  FaceGrinning,
  FaceNeutral,
  FaceSlightlyFrowning,
  FaceSlightlySmiling,
} from 'lucide-react';
import {
  type HTMLAttributes,
  type ReactNode,
  type SyntheticEvent,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  useTransition,
} from 'react';
import {
  actionResponse,
  blockFeedback,
  pageFeedback,
  type ActionResponse,
  type BlockFeedback,
  type PageFeedback,
  type PageFeedbackOpinion,
} from './schema';
import { z } from 'zod/mini';
import { usePathname } from 'fumadocs-core/framework';

const pageFeedbackResult = z.extend(pageFeedback, {
  response: actionResponse,
});

const blockFeedbackResult = z.extend(blockFeedback, {
  response: actionResponse,
});

type PageFeedbackResult = z.infer<typeof pageFeedbackResult>;
type BlockFeedbackResult = z.infer<typeof blockFeedbackResult>;

const FEEDBACK_FACES: {
  opinion: PageFeedbackOpinion;
  label: string;
  Icon: typeof FaceSlightlyFrowning;
}[] = [
  { opinion: 'awful', label: 'Not helpful', Icon: FaceSlightlyFrowning },
  { opinion: 'bad', label: 'Could be better', Icon: FaceNeutral },
  { opinion: 'good', label: 'Helpful', Icon: FaceSlightlySmiling },
  { opinion: 'great', label: 'Very helpful', Icon: FaceGrinning },
];

const SUCCESS_CLOSE_MS = 1800;

function parseStoredPageFeedback(value: string | undefined): PageFeedbackResult | null {
  if (!value) return null;
  try {
    const result = pageFeedbackResult.safeParse(JSON.parse(value));
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}

function parseStoredBlockFeedback(value: string | undefined): BlockFeedbackResult | null {
  if (!value) return null;
  try {
    const result = blockFeedbackResult.safeParse(JSON.parse(value));
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}

function FeedbackFaces({
  activeIndex,
  disabled,
  onActiveIndexChange,
}: {
  activeIndex: number;
  disabled?: boolean;
  onActiveIndexChange: (index: number) => void;
}) {
  return (
    <FluidTabs
      activeIndex={activeIndex}
      onActiveIndexChange={onActiveIndexChange}
      className="w-auto max-w-none"
      indicatorClassName="bg-blue-500 shadow-none dark:bg-blue-500"
    >
      <FluidTabs.List
        aria-label="How helpful was this page?"
        className="h-8 gap-0.5 bg-transparent p-0 dark:bg-transparent"
      >
        {FEEDBACK_FACES.map((face) => (
          <FluidTabs.Tab
            key={face.opinion}
            label={face.label}
            disabled={disabled}
            className={cn(
              'size-8 flex-none px-0 text-fd-muted-foreground',
              'aria-selected:text-white',
            )}
          >
            <FluidTabs.Icon>
              <face.Icon aria-hidden="true" />
            </FluidTabs.Icon>
          </FluidTabs.Tab>
        ))}
      </FluidTabs.List>
    </FluidTabs>
  );
}

/**
 * A feedback component to be attached at the end of page
 */
export function Feedback({
  onSendAction,
}: {
  onSendAction: (feedback: PageFeedback) => Promise<ActionResponse>;
}) {
  const pathname = usePathname();
  const os = useOs();
  const [open, openHandlers] = useDisclosure(false);
  const [isPreview, previewHandlers] = useDisclosure(false);
  const [opinionIndex, setOpinionIndex] = useState(-1);
  const [message, setMessage] = useInputState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [previous, setPrevious, removePrevious] = useLocalStorage<PageFeedbackResult | null>({
    key: `docs-feedback-${pathname}`,
    defaultValue: null,
    deserialize: parseStoredPageFeedback,
  });

  const selectedFace = FEEDBACK_FACES[opinionIndex];
  const canSubmit =
    selectedFace != null && message.trim().length > 0 && !isPending && !showSuccess;
  const shortcutLabel = os === 'macos' || os === 'ios' ? '⌘↵' : 'Ctrl+↵';

  const closeAfterSuccess = useTimeout(() => {
    setShowSuccess(false);
    openHandlers.close();
    setOpinionIndex(-1);
    setMessage('');
    previewHandlers.close();
  }, SUCCESS_CLOSE_MS);

  function handleOpenChange(next: boolean) {
    if (next) {
      openHandlers.open();
      return;
    }

    closeAfterSuccess.clear();
    openHandlers.close();
    setShowSuccess(false);
    previewHandlers.close();
    setErrorMessage(null);

    if (!previous) {
      setOpinionIndex(-1);
      setMessage('');
    }
  }

  function handleFaceChange(index: number) {
    if (previous) return;
    setOpinionIndex(index);
    setErrorMessage(null);
    if (!open) openHandlers.open();
  }

  function submit(e?: SyntheticEvent) {
    e?.preventDefault();
    if (!canSubmit || selectedFace == null) return;

    startTransition(async () => {
      const parsed = pageFeedback.safeParse({
        url: location.href,
        opinion: selectedFace.opinion,
        message: message.trim(),
      });

      if (!parsed.success) {
        setErrorMessage('Please add a short note before sending.');
        return;
      }

      try {
        const response = await onSendAction(parsed.data);
        setPrevious({
          response,
          ...parsed.data,
        });
        setShowSuccess(true);
        closeAfterSuccess.start();
      } catch {
        setErrorMessage('Could not send feedback. Please try again.');
      }
    });
  }

  useHotkey('Escape', () => handleOpenChange(false), {
    enabled: open,
    ignoreInputs: false,
  });

  useHotkey('Mod+Enter', () => submit(), {
    enabled: open && canSubmit,
    ignoreInputs: false,
    preventDefault: true,
  });

  const collapsedTrigger = previous ? (
    <div className="flex items-center gap-3 rounded-full border bg-fd-card px-4 py-2 text-sm shadow-lg">
      <p className="font-medium">Thanks for the feedback!</p>
      {previous.response.githubUrl ? (
        <a
          href={previous.response.githubUrl}
          rel="noreferrer noopener"
          target="_blank"
          className="text-fd-muted-foreground underline-offset-4 hover:underline"
        >
          View on GitHub
        </a>
      ) : null}
      <button
        type="button"
        className="text-fd-muted-foreground underline-offset-4 hover:underline"
        onClick={() => {
          removePrevious();
          setOpinionIndex(-1);
          setMessage('');
        }}
      >
        Submit again
      </button>
    </div>
  ) : (
    <div className="flex items-center gap-4 rounded-full border bg-fd-card px-4 py-1.5 shadow-lg">
      <p className="text-sm font-medium">Was this helpful?</p>
      <FeedbackFaces
        activeIndex={-1}
        onActiveIndexChange={handleFaceChange}
      />
    </div>
  );

  return (
    <div className="relative z-50 overflow-visible border-y py-3">
      <PopoverForm
        title="Was this helpful?"
        open={open}
        setOpen={handleOpenChange}
        showSuccess={showSuccess}
        hideTitle
        width="min(100%, 420px)"
        height="340px"
        className="z-50 justify-start"
        trigger={collapsedTrigger}
        openChild={
          <form className="flex h-full flex-col" onSubmit={submit}>
            <div className="flex items-center justify-between gap-3 px-4 pt-3.5">
              <p className="text-sm font-medium">Was this helpful?</p>
              <FeedbackFaces
                activeIndex={opinionIndex}
                onActiveIndexChange={handleFaceChange}
              />
            </div>

            <div className="mt-4 flex items-center justify-between px-4">
              <span className="text-[11px] font-medium tracking-[0.14em] text-fd-muted-foreground uppercase">
                Feedback
              </span>
              <button
                type="button"
                className="rounded-full bg-fd-secondary px-2.5 py-0.5 text-[11px] font-medium text-fd-muted-foreground"
                onClick={previewHandlers.toggle}
              >
                {isPreview ? 'Edit' : 'Preview'}
              </button>
            </div>

            <div className="relative mx-4 mt-2 min-h-0 flex-1">
              {isPreview ? (
                <div className="h-full overflow-auto rounded-xl border bg-fd-secondary p-3 text-sm whitespace-pre-wrap text-fd-secondary-foreground">
                  {message.trim() ? message : 'Your feedback...'}
                </div>
              ) : (
                <textarea
                  autoFocus
                  required
                  value={message}
                  onChange={setMessage}
                  aria-label="Your feedback"
                  placeholder="Your feedback..."
                  className="h-full w-full resize-none rounded-xl border bg-fd-secondary p-3 pb-7 text-sm text-fd-secondary-foreground outline-none placeholder:text-fd-muted-foreground focus-visible:outline-hidden"
                />
              )}
              <span className="pointer-events-none absolute end-3 bottom-2 text-[11px] text-fd-muted-foreground">
                {shortcutLabel} supported
              </span>
            </div>

            {errorMessage ? (
              <p className="px-4 pt-2 text-xs text-fd-muted-foreground">{errorMessage}</p>
            ) : null}

            <div className="mt-3 flex items-center justify-between gap-3 border-t px-4 py-3">
              <p className="text-xs text-fd-muted-foreground">We appreciate your input.</p>
              <button
                type="submit"
                disabled={!canSubmit}
                className={cn(
                  'rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
                  canSubmit
                    ? 'bg-foreground text-background'
                    : 'bg-fd-secondary text-fd-muted-foreground',
                )}
              >
                {isPending ? 'Sending…' : 'Send Feedback'}
              </button>
            </div>
          </form>
        }
        successChild={
          <PopoverFormSuccess
            title="Thanks for the feedback!"
            description="We appreciate your input."
          />
        }
      />
    </div>
  );
}

export interface FeedbackTextProps {
  onSendAction: (feedback: BlockFeedback) => Promise<ActionResponse>;
  children?: ReactNode;
}

/**
 * A feedback component for each content block in page, should be used with `remarkBlockId({ addDataAttribute: 'feedback' })`.
 *
 * See https://fumadocs.dev/docs/integrations/feedback.
 */
export function FeedbackText({ onSendAction, children }: FeedbackTextProps) {
  const [popup, _setPopup] = useState<{
    mode: 'tooltip' | 'expanded';
    blockId: string;
    selection: string;
    range: Range;
  } | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const { refs, floatingStyles } = useFloating({
    open: popup !== null,
    placement: 'bottom',
    middleware: [offset(6), flip(), shift({ padding: 8 })],
    whileElementsMounted: autoUpdate,
  });

  function expandPopup() {
    if (popup?.mode !== 'tooltip') return;

    const highlight = new Highlight(popup.range);
    CSS.highlights.set('fd-feedback-text', highlight);

    _setPopup({ ...popup, mode: 'expanded' });
  }

  function closePopup() {
    if (popup?.mode === 'expanded') {
      CSS.highlights.delete('fd-feedback-text');
    }

    _setPopup(null);
  }

  const updateSelectionPopover = useEffectEvent(() => {
    if (popup && popup.mode === 'expanded') return;

    const container = containerRef.current;
    const selection = window.getSelection();

    if (!container || !selection || selection.isCollapsed || selection.rangeCount === 0) {
      closePopup();
      return;
    }

    const range = selection.getRangeAt(0).cloneRange();
    if (!container.contains(range.commonAncestorContainer)) {
      closePopup();
      return;
    }

    const selectionText = selection.toString().trim();
    // also prevent cross-paragraph selection
    if (selectionText.length === 0 || selectionText.includes('\n')) {
      closePopup();
      return;
    }

    const element =
      range.startContainer instanceof Element
        ? range.startContainer
        : range.startContainer.parentElement;
    const blockId = element?.closest('[data-block="feedback"]')?.id;
    if (!blockId) {
      closePopup();
      return;
    }

    refs.setReference({
      getBoundingClientRect() {
        return range.getBoundingClientRect();
      },
      contextElement: container,
    });

    _setPopup({ mode: 'tooltip', range, selection: selectionText, blockId });
  });

  const closeOnPointerDown = useEffectEvent((event: PointerEvent) => {
    const target = event.target;
    if (popup === null || !(target instanceof Node)) return;

    if (
      refs.floating.current?.contains(target) ||
      (popup.mode === 'tooltip' && containerRef.current?.contains(target))
    ) {
      return;
    }

    closePopup();
  });

  useHotkey('Escape', () => closePopup(), {
    enabled: popup !== null,
    ignoreInputs: false,
  });

  useWindowEvent('pointerdown', closeOnPointerDown);

  useEffect(() => {
    let frame: number | null = null;

    function scheduleSelectionPopover() {
      if (frame !== null) window.cancelAnimationFrame(frame);

      frame = window.requestAnimationFrame(() => {
        frame = null;
        updateSelectionPopover();
      });
    }

    document.addEventListener('selectionchange', scheduleSelectionPopover);

    return () => {
      document.removeEventListener('selectionchange', scheduleSelectionPopover);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div
        ref={containerRef}
        className="prose-no-margin [&_::highlight(fd-feedback-text)]:bg-fd-primary [&_::highlight(fd-feedback-text)]:text-fd-primary-foreground"
      >
        {children}
      </div>

      {popup && (
        <div
          ref={refs.setFloating}
          className={cn(
            'not-prose z-40 text-sm bg-fd-popover text-fd-popover-foreground border overflow-hidden shadow-lg rounded-xl w-30 h-9.5 box-content transition-[width,height]',
            popup.mode === 'expanded' ? 'w-[300px] h-32 max-w-[98vw]' : 'select-none',
          )}
          style={floatingStyles}
        >
          {popup.mode === 'tooltip' ? (
            <div className="w-30 h-9.5 p-1">
              <button
                className={cn(
                  buttonVariants({ variant: 'ghost', size: 'sm' }),
                  'size-full gap-1.5',
                )}
                onClick={expandPopup}
              >
                <CornerDownRightIcon className="size-4 text-fd-muted-foreground" />
                Feedback
              </button>
            </div>
          ) : (
            <FeedbackTextForm
              blockId={popup.blockId}
              selection={popup.selection}
              onSendAction={onSendAction}
              onClose={closePopup}
              container={{ className: 'p-2 w-[300px] h-32 max-w-[98vw] animate-fd-fade-in' }}
            />
          )}
        </div>
      )}
    </>
  );
}

function FeedbackTextForm({
  blockId,
  selection,
  onSendAction,
  onClose,
  container,
}: {
  container: HTMLAttributes<HTMLElement>;
  blockId: string;
  selection: string;
  onSendAction: (feedback: BlockFeedback) => Promise<ActionResponse>;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const [previous, setPrevious, removePrevious] = useLocalStorage<BlockFeedbackResult | null>({
    key: `docs-feedback-${pathname}-${blockId}`,
    defaultValue: null,
    deserialize: parseStoredBlockFeedback,
  });
  const [message, setMessage] = useInputState('');
  const [isPending, startTransition] = useTransition();

  function submit(e?: SyntheticEvent) {
    startTransition(async () => {
      const parsed = blockFeedback.safeParse({
        blockId,
        blockBody: selection,
        url: location.href,
        message,
      });
      if (!parsed.success) return;

      const response = await onSendAction(parsed.data);
      setPrevious({
        response,
        ...parsed.data,
      });
      setMessage('');
    });

    e?.preventDefault();
  }

  if (previous)
    return (
      <div
        {...container}
        className={cn(
          'flex flex-col items-center justify-center gap-2 text-fd-muted-foreground text-center',
          container.className,
        )}
      >
        <p>Thank you for your feedback!</p>
        <div className="flex flex-row items-center gap-2">
          <a
            href={previous.response?.githubUrl}
            rel="noreferrer noopener"
            target="_blank"
            className={cn(
              buttonVariants({
                variant: 'default',
              }),
              'text-xs',
            )}
          >
            View on GitHub
          </a>

          <button
            className={cn(
              buttonVariants({
                variant: 'secondary',
              }),
              'text-xs',
            )}
            onClick={() => {
              removePrevious();
            }}
          >
            Submit Again
          </button>
        </div>
      </div>
    );

  return (
    <form
      {...container}
      className={cn('flex flex-col gap-2', container.className)}
      onSubmit={submit}
    >
      <textarea
        autoFocus
        required
        value={message}
        onChange={setMessage}
        className="border rounded-lg bg-fd-secondary text-fd-secondary-foreground p-3 resize-none focus-visible:outline-hidden placeholder:text-fd-muted-foreground"
        placeholder="Leave your feedback..."
        onKeyDown={(e) => {
          // keyCode 229: Safari fires `compositionend` before this keydown, `isComposing` is already false
          if (e.nativeEvent.isComposing || e.keyCode === 229) return;
          if (!e.shiftKey && e.key === 'Enter') {
            submit(e);
          }
        }}
      />
      <div className="grid grid-cols-2 gap-2 mt-auto">
        <button
          type="submit"
          className={cn(buttonVariants({ variant: 'default', size: 'sm' }), 'gap-1.5')}
          disabled={isPending}
        >
          <CornerDownRightIcon className="size-4" />
          Submit
        </button>
        <button
          type="button"
          className={cn(buttonVariants({ variant: 'secondary', size: 'sm' }), 'gap-1.5')}
          disabled={isPending}
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </form>
  );
}
